import React from "react";
import "./SuccessStoriesComponent.css";

export default function SuccessStoriesComponent() {
  const stories = [
    {
      name: "Emma Johnson",
      title: "Landed her dream job at Google",
      story:
        "After completing our full-stack program, Emma secured a position at Google as a Software Engineer. She credits the career guidance and mock interviews for her success.",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "David Patel",
      title: "Started his own tech startup",
      story:
        "David launched his startup focusing on AI-driven analytics after completing our entrepreneurship bootcamp. His company now employs over 20 people.",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      name: "Sophia Chen",
      title: "Transitioned from teaching to UX Design",
      story:
        "Sophia switched careers successfully after joining our UX Design course. She’s now designing educational apps used by thousands of students.",
      image: "https://randomuser.me/api/portraits/women/47.jpg",
    },
  ];

  return (
    <section className="success-stories">
      <h2>Success Stories</h2>
      <div className="stories-grid">
        {stories.map((story, index) => (
          <div className="story-card" key={index}>
            <img
              src={story.image}
              alt={story.name}
              className="story-photo"
            />
            <h3>{story.name}</h3>
            <h4>{story.title}</h4>
            <p>{story.story}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
