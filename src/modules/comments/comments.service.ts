import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface CommentEntity {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  createdAt: Date;
}

@Injectable()
export class CommentsService {
  private comments = new Map<string, CommentEntity>();

  create(content: string, postId: string, authorId: string): CommentEntity {
    const comment: CommentEntity = { id: uuidv4(), content, postId, authorId, createdAt: new Date() };
    this.comments.set(comment.id, comment);
    return comment;
  }

  findByPostId(postId: string): CommentEntity[] {
    return Array.from(this.comments.values()).filter((c) => c.postId === postId);
  }

  delete(id: string): boolean {
    return this.comments.delete(id);
  }
}
