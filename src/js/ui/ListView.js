const images = { python: 'python', web: 'web', ux: 'ux' };

export class ListView {
  constructor(element, onLike) { this.element = element; this.onLike = onLike; }
  render(items) {
    this.element.replaceChildren();
    if (!items.length) {
      const msg = document.createElement('p'); msg.textContent = 'No courses match your search.';
      this.element.append(msg); return;
    }
    for (const course of items) {
      const article = document.createElement('article'); article.className = 'course-card lab4-card';
      const image = document.createElement('img');
      image.src = `./assets/${images[course.imageKey] || 'python'}-400.webp`;
      image.alt = `${course.title} course illustration`; image.width = 400; image.height = 220; image.loading = 'lazy';
      const heading = document.createElement('h2'); heading.textContent = course.title;
      const description = document.createElement('p'); description.textContent = course.description;
      const duration = document.createElement('p'); duration.textContent = `Duration: ${course.duration}`;
      const price = document.createElement('p'); price.textContent = `Price: $${course.price}`;
      const rating = document.createElement('p'); rating.textContent = `Rating: ${Number(course.rating).toFixed(1)} / 5`;
      const details = document.createElement('a'); details.href = `./course-details.html?id=${course.id}`; details.textContent = 'View Course';
      details.setAttribute('aria-label', `View details for ${course.title}`);
      const preview = document.createElement('a'); preview.href = `#item/${course.id}`; preview.textContent = 'Quick preview'; preview.className = 'lab4-preview-link';
      const like = document.createElement('button'); like.type = 'button'; like.className = 'lab4-like';
      like.textContent = `♥ Like (${course.likes || 0})`;
      like.setAttribute('aria-label', `Like ${course.title}`);
      like.addEventListener('click', () => this.onLike(course, like));
      article.append(image, heading, description, duration, price, rating, details, preview, like);
      this.element.append(article);
    }
  }
}
