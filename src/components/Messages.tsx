import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Send, User } from 'lucide-react';
import { db, auth } from '../lib/firebase';
import { 
  collection, query, where, onSnapshot, addDoc, 
  serverTimestamp, orderBy, doc, getDoc, setDoc, updateDoc 
} from 'firebase/firestore';
import { format } from 'date-fns';

export default function Messages() {
  const { t } = useTranslation();
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConvo, setSelectedConvo] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [otherUsers, setOtherUsers] = useState<Record<string, any>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!currentUser) return;
    
    // Listen to conversations
    const q = query(
      collection(db, 'conversations'),
      where('participants', 'array-contains', currentUser.uid)
    );
    
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const convos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setConversations(convos);
      
      // Fetch user details for participants
      const usersToFetch = new Set<string>();
      convos.forEach((c: any) => {
        c.participants.forEach((pId: string) => {
          if (pId !== currentUser.uid) usersToFetch.add(pId);
        });
      });
      
      const userCache = { ...otherUsers };
      for (const uid of usersToFetch) {
        if (!userCache[uid]) {
          try {
             const userDoc = await getDoc(doc(db, 'users', uid));
             if (userDoc.exists()) {
               userCache[uid] = userDoc.data();
             } else {
               userCache[uid] = { name: 'Unknown User' };
             }
          } catch (e) {
             console.error(e);
             userCache[uid] = { name: 'Unknown User' };
          }
        }
      }
      setOtherUsers(userCache);
    });

    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    if (!selectedConvo || !currentUser) return;
    
    const q = query(
      collection(db, `conversations/${selectedConvo}/messages`),
      orderBy('createdAt', 'asc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      // Scroll to bottom
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    });
    
    return () => unsubscribe();
  }, [selectedConvo, currentUser]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConvo || !currentUser) return;
    
    const msgText = newMessage.trim();
    setNewMessage('');
    
    try {
      await addDoc(collection(db, `conversations/${selectedConvo}/messages`), {
        text: msgText,
        senderId: currentUser.uid,
        createdAt: new Date().toISOString()
      });
      
      await updateDoc(doc(db, 'conversations', selectedConvo), {
        lastMessage: msgText,
        updatedAt: new Date().toISOString()
      });
    } catch (e) {
      console.error("Error sending message:", e);
    }
  };

  const startDummyChat = async () => {
    if (!currentUser) return;
    
    try {
      // Create a dummy buyer first
      const dummyBuyerId = 'buyer-demo-123';
      await setDoc(doc(db, 'users', dummyBuyerId), {
        name: 'Lagos Main Market Buyer',
        email: 'buyer@example.com',
        phone: '08000000000',
        createdAt: new Date().toISOString()
      }, { merge: true });
      
      const newConvoRef = await addDoc(collection(db, 'conversations'), {
        participants: [currentUser.uid, dummyBuyerId],
        updatedAt: new Date().toISOString(),
        lastMessage: 'I am interested in your tomatoes.'
      });
      
      // Add first message
      await addDoc(collection(db, `conversations/${newConvoRef.id}/messages`), {
         text: 'I am interested in your tomatoes. Can you supply 50 bags this week?',
         senderId: dummyBuyerId,
         createdAt: new Date().toISOString()
      });
      
    } catch (e) {
      console.error(e);
    }
  };

  const currentChatUser = selectedConvo 
    ? conversations.find(c => c.id === selectedConvo)?.participants.find((p: string) => p !== currentUser?.uid)
    : null;
    
  const chatUserName = currentChatUser ? (otherUsers[currentChatUser]?.name || 'Unknown User') : '';

  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[24px] shadow-sm flex flex-col md:flex-row overflow-hidden h-[600px]">
      
      {/* Conversations List */}
      <div className="w-full md:w-1/3 border-r border-[var(--color-border)] flex flex-col bg-[var(--color-bg-tint)]">
        <div className="p-4 border-b border-[var(--color-border)] flex justify-between items-center bg-[var(--color-surface)] z-10 relative">
           <h2 className="font-bold font-heading">Messages</h2>
           {conversations.length === 0 && (
             <button onClick={startDummyChat} className="text-xs text-[var(--color-primary)] font-semibold border border-[var(--color-primary)] px-2 py-1 rounded">
               Start Chat
             </button>
           )}
        </div>
        <div className="overflow-y-auto flex-1">
          {conversations.length === 0 ? (
            <div className="p-8 text-center text-sm opacity-50 flex flex-col items-center">
              <MessageSquare className="w-8 h-8 mb-2 opacity-50" />
              <p>No messages yet.</p>
            </div>
          ) : (
            conversations.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).map(convo => {
              const otherUserId = convo.participants.find((p: string) => p !== currentUser?.uid);
              const name = otherUserId ? (otherUsers[otherUserId]?.name || 'User') : 'User';
              const isSelected = selectedConvo === convo.id;
              
              return (
                <button
                  key={convo.id}
                  onClick={() => setSelectedConvo(convo.id)}
                  className={`w-full text-left p-4 border-b border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors flex items-center gap-3 ${isSelected ? 'bg-[var(--color-surface)] border-l-4 border-l-[var(--color-primary)]' : ''}`}
                >
                  <div className="w-10 h-10 rounded-full bg-[var(--color-border)] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 opacity-50" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-semibold text-sm truncate text-[var(--color-text-main)]">{name}</p>
                    <p className="text-xs text-[var(--color-text-muted)] truncate">{convo.lastMessage || 'Start a conversation'}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[var(--color-surface)]">
        {selectedConvo ? (
          <>
            <div className="p-4 border-b border-[var(--color-border)] flex items-center gap-3 bg-[var(--color-surface)] z-10 relative">
               <div className="w-10 h-10 rounded-full bg-[var(--color-border)] flex items-center justify-center shrink-0">
                 <User className="w-5 h-5 opacity-50" />
               </div>
               <div>
                  <h3 className="font-bold text-sm text-[var(--color-text-main)]">{chatUserName}</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Verified Buyer</p>
               </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {messages.map((msg, i) => {
                 const isMe = msg.senderId === currentUser?.uid;
                 return (
                   <div key={msg.id || i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${isMe ? 'bg-[var(--color-primary)] text-white rounded-br-sm' : 'bg-[var(--color-bg-tint)] border border-[var(--color-border)] text-[var(--color-text-main)] rounded-bl-sm'}`}>
                       <p className="text-sm">{msg.text}</p>
                       <p className={`text-[10px] mt-1 ${isMe ? 'text-white/70 text-right' : 'text-[var(--color-text-muted)]'}`}>
                         {format(new Date(msg.createdAt), 'HH:mm')}
                       </p>
                     </div>
                   </div>
                 );
               })}
               <div ref={messagesEndRef} />
            </div>
            
            <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-[var(--color-bg-tint)] border border-[var(--color-border)] text-[var(--color-text-main)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] text-sm"
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-[var(--color-primary)] text-white px-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-[var(--color-text-muted)] p-8 text-center">
            <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
            <p className="font-semibold text-[var(--color-text-main)]">Your Messages</p>
            <p className="text-sm max-w-sm mt-2">Select a conversation from the left to start chatting with verified buyers and logistics partners.</p>
          </div>
        )}
      </div>
      
    </div>
  );
}
