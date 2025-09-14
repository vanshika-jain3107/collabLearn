// src/app/features/collaboration/components/topic-chat/topic-chat.component.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';

import { ChatService } from '../../../../core/services/chat.service';
import { TopicService } from '../../../../core/services/topic.service';
import { AuthService } from '../../../../core/services/auth.service';

import { Topic } from '../../../../core/models/topic.model';
import { Message } from '../../../../core/models/message.model';
import { User } from '../../../../core/models/user.model';

@Component({
  selector: 'app-topic-chat',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './topic-chat.component.html',
})
export class TopicChatComponent implements OnInit {
  topic: Topic | undefined;
  messages$!: Observable<Message[]>;
  messageControl = new FormControl('', [Validators.required]);
  currentUser: User | null = null;
  private topicId!: number;

  constructor(
    private route: ActivatedRoute,
    private topicService: TopicService,
    private chatService: ChatService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Get the topic ID from the URL.
    const id = this.route.snapshot.paramMap.get('id');
    this.topicId = Number(id);

    // Get the topic details.
    this.topic = this.topicService.getTopicById(this.topicId);

    // Subscribe to the current user state.
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // "Join" the topic to start receiving messages.
    this.chatService.joinTopic(this.topicId);

    // Get the message stream for display in the template.
    this.messages$ = this.chatService.getMessages();
  }

  sendMessage(): void {
    if (this.messageControl.invalid || !this.currentUser) {
      return;
    }

    const messageText = this.messageControl.value as string;
    this.chatService.sendMessage(this.topicId, messageText, this.currentUser);

    // Clear the input field after sending.
    this.messageControl.reset();
  }
}