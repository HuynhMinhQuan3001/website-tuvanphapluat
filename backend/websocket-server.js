const WebSocket = require('ws');
const jwt = require('jsonwebtoken');
const Message = require('./models/Message');
const realtimeNotificationService = require('./services/realtimeNotificationService');

// Store active connections
const clients = new Map();
const lawyerClients = new Map();

// Function to broadcast message to all clients in a conversation
function broadcastToConversation(conversationId, message, excludeClientId = null) {
  console.log(`Broadcasting to conversation ${conversationId}, excluding ${excludeClientId}`);
  let sentCount = 0;
  
  // Send to regular users
  clients.forEach((client, clientId) => {
    if (client.conversationId === conversationId && clientId !== excludeClientId && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(message));
      sentCount++;
      console.log(`Sent message to user client ${clientId}: ${client.userName}`);
    }
  });
  
  // Also send to admin/lawyer clients in this conversation
  lawyerClients.forEach((client, lawyerId) => {
    if (client.conversationId === conversationId && client.id !== excludeClientId && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(message));
      sentCount++;
      console.log(`Sent message to lawyer client ${lawyerId}: ${client.userName || client.lawyerName}`);
    }
  });
  
  console.log(`Message broadcasted to ${sentCount} clients in conversation ${conversationId}`);
  return sentCount > 0;
}

// Function to send message to specific lawyer
function sendToLawyer(lawyerId, message) {
  const lawyerClient = lawyerClients.get(lawyerId);
  if (lawyerClient && lawyerClient.ws.readyState === WebSocket.OPEN) {
    lawyerClient.ws.send(JSON.stringify(message));
  }
}

// Function to get all active conversations for admin
function getActiveConversations() {
  const conversations = new Map();
  
  clients.forEach((client, clientId) => {
    if (client.conversationId && client.role === 'user') {
      if (!conversations.has(client.conversationId)) {
        conversations.set(client.conversationId, {
          id: client.conversationId,
          userName: client.userName,
          userId: client.userId,
          lawyerId: client.lawyerId,
          lawyerName: client.lawyerName,
          consultationId: client.consultationId,
          messages: [],
          lastActivity: client.lastActivity
        });
      }
    }
  });
  
  return Array.from(conversations.values());
}

// Create WebSocket server
function createWebSocketServer(server) {
  const wss = new WebSocket.Server({ server });
  
  wss.on('connection', (ws, req) => {
    console.log('New WebSocket connection established');
    
    let clientId = null;
    let isAuthenticated = false;
    
    // Handle incoming messages
    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        
        // Handle authentication
        if (message.type === 'auth') {
          const { token, role, conversationId, userName, userId, lawyerId, lawyerName, consultationId } = message;
          
          // Verify JWT token
          try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            isAuthenticated = true;
            clientId = `${role}-${Date.now()}-${Math.random()}`;
           
            const clientInfo = {
              ws,
              id: clientId,
              role, // 'user' or 'lawyer' or 'admin'
              conversationId,
              userName,
              userId,
              lawyerId,
              lawyerName,
              consultationId,
              lastActivity: new Date()
            };
           
            if (role === 'lawyer' || role === 'admin') {
              lawyerClients.set(lawyerId || 'admin', clientInfo);
            } else {
              clients.set(clientId, clientInfo);
              // Handle user connection for real-time notifications
              if (userId) {
                realtimeNotificationService.handleUserConnection(userId, ws);
              }
            }
           
            // Send success response
            ws.send(JSON.stringify({
              type: 'auth_success',
              clientId,
              role,
              conversationId,
              userName,
              userId
            }));
           
            // If admin, send active conversations
            if (role === 'admin') {
              const activeConversations = getActiveConversations();
              ws.send(JSON.stringify({
                type: 'active_conversations',
                conversations: activeConversations
              }));
            }
           
            console.log(`Client authenticated: ${role} - ${userName || lawyerName}`);
           
          } catch (error) {
            console.error('Authentication failed:', error);
            ws.send(JSON.stringify({
              type: 'auth_error',
              message: 'Authentication failed'
            }));
            ws.close();
          }
          return;
        }
        
        // Handle chat messages
        if (message.type === 'message' && isAuthenticated) {
          const client = clients.get(clientId) || Array.from(lawyerClients.values()).find(c => c.id === clientId);
          
          if (!client) {
            console.log('No client found for message, clientId:', clientId);
            return;
          }
          
          const chatMessage = {
            id: `msg-${Date.now()}`,
            conversationId: client.conversationId,
            senderId: client.userId || client.lawyerId,
            senderName: client.userName || client.lawyerName,
            senderRole: client.role === 'user' ? 'user' : 'lawyer',
            content: message.content,
            timestamp: new Date()
          };
          
          console.log(`Processing message from ${client.role}: ${client.userName || client.lawyerName}`);
          console.log(`Message content: ${message.content}`);
          console.log(`Conversation ID: ${client.conversationId}`);
          
          // Save message to database
          try {
            const newMessage = new Message({
              conversationId: client.conversationId,
              senderId: client.userId || client.lawyerId,
              senderName: client.userName || client.lawyerName,
              senderRole: client.role === 'user' ? 'user' : 'lawyer',
              content: message.content,
              timestamp: new Date(),
              consultationId: client.consultationId
            });
           
            await newMessage.save();
            console.log(`Message saved to database: ${message.content.substring(0, 30)}...`);
          } catch (error) {
            console.error('Error saving message to database:', error);
          }
          
          // Update client last activity
          client.lastActivity = new Date();
          
          // Broadcast to conversation
          console.log(`Broadcasting message to conversation ${client.conversationId}`);
          
          // Count how many clients will receive the message
          let recipientCount = 0;
          clients.forEach((clientInfo, clientId) => {
            if (clientInfo.conversationId === client.conversationId && clientId !== clientId && clientInfo.ws.readyState === WebSocket.OPEN) {
              recipientCount++;
            }
          });
          
          // Also check admin clients
          lawyerClients.forEach((lawyerClient, lawyerId) => {
            if (lawyerClient.conversationId === client.conversationId && lawyerClient.id !== clientId && lawyerClient.ws.readyState === WebSocket.OPEN) {
              recipientCount++;
            }
          });
          
          console.log(`Will send message to ${recipientCount} recipients`);
          
          broadcastToConversation(client.conversationId, {
            type: 'message',
            ...chatMessage
          }, clientId);
          
          console.log(`Message broadcasted to ${recipientCount} recipients`);
          
          // If this is from user, also notify admin/lawyer
          if (client.role === 'user') {
            console.log(`Notifying admin about new message from ${client.userName}`);
            const notifyResult = sendToLawyer(client.lawyerId || 'admin', {
              type: 'new_message',
              conversationId: client.conversationId,
              userName: client.userName,
              message: message.content
            });
            console.log(`Admin notification result: ${notifyResult ? 'success' : 'failed'}`);
          }
          
          // If this is from admin, also notify user
          if (client.role === 'admin' || client.role === 'lawyer') {
            console.log(`Notifying user about new message from admin`);
            
            // Find all users in this conversation
            clients.forEach((clientInfo, clientId) => {
              if (clientInfo.conversationId === client.conversationId && clientInfo.role === 'user' && clientInfo.ws.readyState === WebSocket.OPEN) {
                clientInfo.ws.send(JSON.stringify({
                  type: 'message',
                  ...chatMessage
                }));
                console.log(`Sent message to user: ${clientInfo.userName}`);
              }
            });
          }
          
          return;
        }
        
        // Handle admin joining conversation
        if (message.type === 'join_conversation' && isAuthenticated) {
          const adminClient = Array.from(lawyerClients.values()).find(c => c.role === 'admin' && c.id === clientId);
          if (adminClient) {
            adminClient.conversationId = message.conversationId;
            console.log(`Admin joining conversation: ${message.conversationId}`);
            
            // Send conversation history
            const messages = await Message.find({ conversationId: message.conversationId })
              .sort({ timestamp: 1 })
              .limit(50);
            
            console.log(`Found ${messages.length} messages for conversation ${message.conversationId}`);
            
            ws.send(JSON.stringify({
              type: 'conversation_history',
              conversationId: message.conversationId,
              messages
            }));
            
            // Notify all users in this conversation that admin has joined
            clients.forEach((client, clientId) => {
              if (client.conversationId === message.conversationId && client.ws.readyState === WebSocket.OPEN) {
                client.ws.send(JSON.stringify({
                  type: 'admin_joined',
                  conversationId: message.conversationId,
                  adminName: adminClient.userName || adminClient.lawyerName || 'Admin'
                }));
                console.log(`Notified user ${client.userName} that admin joined conversation ${message.conversationId}`);
              }
            });
           
            console.log(`Admin joined conversation: ${message.conversationId}`);
          } else {
            console.log(`Admin client not found for clientId: ${clientId}`);
          }
          return;
        }
        
        // Handle user joining conversation
        if (message.type === 'join_conversation' && isAuthenticated) {
          const client = clients.get(clientId);
          if (client) {
            client.conversationId = message.conversationId;
            
            // Send conversation history
            const messages = await Message.find({ conversationId: message.conversationId })
              .sort({ timestamp: 1 })
              .limit(50);
            
            ws.send(JSON.stringify({
              type: 'conversation_history',
              conversationId: message.conversationId,
              messages
            }));
            
            console.log(`User joined conversation: ${message.conversationId}`);
          }
          return;
        }
        
      } catch (error) {
        console.error('Error handling WebSocket message:', error);
        ws.send(JSON.stringify({
          type: 'error',
          message: 'Invalid message format'
        }));
      }
    });
    
    // Handle connection close
    ws.on('close', () => {
      console.log('WebSocket connection closed');
      
      if (clientId) {
        clients.delete(clientId);
        
        // Remove from lawyer clients if it's a lawyer/admin
        lawyerClients.forEach((client, lawyerId) => {
          if (client.id === clientId) {
            lawyerClients.delete(lawyerId);
          }
        });
        
        // Find the client that disconnected and notify others
        let disconnectedClient = null;
        
        // Check in regular clients
        if (clients.has(clientId)) {
          disconnectedClient = clients.get(clientId);
        }
        
        // Check in lawyer clients
        if (!disconnectedClient) {
          for (const [lawyerId, client] of lawyerClients.entries()) {
            if (client.id === clientId) {
              disconnectedClient = client;
              break;
            }
          }
        }
        
        if (disconnectedClient && disconnectedClient.conversationId) {
          broadcastToConversation(disconnectedClient.conversationId, {
            type: 'user_left',
            userName: disconnectedClient.userName || disconnectedClient.lawyerName
          }, clientId);
        }
      }
    });
    
    // Handle connection error
    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });
  
  console.log('WebSocket server initialized');
  return wss;
}

module.exports = { createWebSocketServer, broadcastToConversation, getActiveConversations };