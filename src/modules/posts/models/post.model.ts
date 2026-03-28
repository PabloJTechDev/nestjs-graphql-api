import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';

@ObjectType()
export class Post {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field()
  content: string;

  @Field()
  authorId: string;

  @Field(() => User, { nullable: true })
  author?: User;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
