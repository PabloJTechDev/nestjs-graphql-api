import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';

@ObjectType()
export class Comment {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  postId: string;

  @Field()
  authorId: string;

  @Field(() => User, { nullable: true })
  author?: User;

  @Field()
  createdAt: Date;
}
