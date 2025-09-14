// src/app/core/services/chat.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Message } from '../models/message.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // A fake database of messages, mapping a topicId to an array of Messages.
  private mockMessages = new Map<number, Message[]>();

  // This Subject holds the messages for the currently viewed topic.
  private currentMessages$ = new BehaviorSubject<Message[]>([]);

  constructor() {
    this.seedInitialMessages();
  }

  // Gets the messages for the current topic as an Observable.
  getMessages(): Observable<Message[]> {
    return this.currentMessages$.asObservable();
  }

  // "Joins" a topic chat room.
  joinTopic(topicId: number): void {
    const messages = this.mockMessages.get(topicId) || [];
    this.currentMessages$.next(messages); // Push the topic's messages into the stream.
  }

  // Sends a new message.
  sendMessage(topicId: number, text: string, author: User): void {
    const newMessage: Message = {
      id: Date.now(), // simple unique ID
      text: text,
      timestamp: new Date(),
      author: author
    };

    // Get current messages for the topic, add the new one, and update the map.
    const topicMessages = this.mockMessages.get(topicId) || [];
    const updatedMessages = [...topicMessages, newMessage];
    this.mockMessages.set(topicId, updatedMessages);
    
    // IMPORTANT: Push the new, updated array to all subscribers.
    // This is what creates the "real-time" effect.
    this.currentMessages$.next(updatedMessages);
  }

  // Helper to create some initial chat history for demonstration.
  private seedInitialMessages(): void {
    this.mockMessages.set(1, [
      {
        id: 1, text: 'Hey, does anyone have a good article on Signals?', 
        timestamp: new Date(Date.now() - 60000 * 5),
        author: { id: 'ada', name: 'Ada' }
      },
      {
        id: 2, text: 'Yeah, I found a great one on the official Angular blog. I\'ll post the link.',
        timestamp: new Date(Date.now() - 60000 * 3),
        author: { id: 'grace', name: 'Grace' }
      }
    ]);
  }
}