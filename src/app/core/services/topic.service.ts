// src/app/core/services/topic.service.ts

import { Injectable } from '@angular/core';
import { Topic } from '../models/topic.model';

@Injectable({
  providedIn: 'root'
})
export class TopicService {

  // Our hardcoded list of topics, acting as a fake database.
  private topics: Topic[] = [
    {
      id: 1,
      title: 'Angular Signals Explained',
      description: 'Let\'s collaborate to understand the new Signals feature in Angular.'
    },
    {
      id: 2,
      title: 'Mastering TypeScript Generics',
      description: 'A deep dive into creating reusable and type-safe components with generics.'
    },
    {
      id: 3,
      title: 'Tailwind CSS for Beginners',
      description: 'Share tips and tricks for getting started with Tailwind CSS in an Angular project.'
    },
    {
      id: 4,
      title: 'RxJS Best Practices',
      description: 'Discussing common operators and patterns for effective reactive programming.'
    }
  ];

  constructor() { }

  /**
   * Returns the full list of topics.
   */
  getTopics(): Topic[] {
    return this.topics;
  }

  /**
   * Finds and returns a single topic by its unique ID.
   * We will use this later in the chat component.
   */
  getTopicById(id: number): Topic | undefined {
    return this.topics.find(topic => topic.id === id);
  }
}