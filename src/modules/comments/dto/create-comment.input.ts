import { InputType, Field } from '@nestjs/graphql';
import { IsString, MinLength } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field()
  @IsString()
  postId: string;

  @Field()
  @IsString()
  @MinLength(1)
  content: string;
}
