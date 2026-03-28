import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { PubSub } from 'graphql-subscriptions';

export interface PostEntity {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

export const pubSub = new PubSub();

@Injectable()
export class PostsService {
  private posts = new Map<string, PostEntity>();

  create(title: string, content: string, authorId: string): PostEntity {
    const now = new Date();
    const post: PostEntity = { id: uuidv4(), title, content, authorId, createdAt: now, updatedAt: now };
    this.posts.set(post.id, post);
    pubSub.publish('POST_CREATED', { postCreated: post });
    return post;
  }

  findAll(): PostEntity[] {
    return Array.from(this.posts.values());
  }

  findById(id: string): PostEntity | undefined {
    return this.posts.get(id);
  }

  update(id: string, data: Partial<Pick<PostEntity, 'title' | 'content'>>): PostEntity {
    const post = this.posts.get(id);
    if (!post) throw new Error('Post not found');
    Object.assign(post, data, { updatedAt: new Date() });
    return post;
  }

  delete(id: string): boolean {
    return this.posts.delete(id);
  }
}
