import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopicChatComponent } from './topic-chat.component';

describe('TopicChat', () => {
  let component: TopicChatComponent;
  let fixture: ComponentFixture<TopicChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicChatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopicChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
