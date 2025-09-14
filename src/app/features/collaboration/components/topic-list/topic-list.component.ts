// src/app/features/collaboration/components/topic-list/topic-list.component.ts

import { Component, OnInit } from '@angular/core';
import { TopicService } from '../../../../core/services/topic.service';
import { Topic } from '../../../../core/models/topic.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topic-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topic-list.component.html',
})
export class TopicListComponent implements OnInit {
  // This property will hold our array of topics to display.
  topics: Topic[] = [];

  constructor(
    private topicService: TopicService, 
    private router: Router
  ) {}

  // The ngOnInit lifecycle hook runs once when the component is created.
  ngOnInit(): void {
    // We get the topics from our service and store them in the component's property.
    this.topics = this.topicService.getTopics();
  }

  // This method will be called when a user clicks on a topic card.
  selectTopic(topicId: number): void {
    // We use the router to navigate to the specific chat page for the selected topic.
    this.router.navigate(['/topics', topicId]);
  }
}