import { Resolver, Query, Mutation, Args, ID, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Comment } from './models/comment.model';
import { CommentsService } from './comments.service';
import { CreateCommentInput } from './dto/create-comment.input';
import { User } from '../users/models/user.model';
import { UsersService } from '../users/users.service';
import { GqlAuthGuard } from '../../common/guards/gql-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserEntity } from '../users/users.service';

@Resolver(() => Comment)
export class CommentsResolver {
  constructor(
    private readonly commentsService: CommentsService,
    private readonly usersService: UsersService,
  ) {}

  @Query(() => [Comment])
  comments(@Args('postId', { type: () => ID }) postId: string): Comment[] {
    return this.commentsService.findByPostId(postId);
  }

  @Mutation(() => Comment)
  @UseGuards(GqlAuthGuard)
  createComment(
    @Args('input') input: CreateCommentInput,
    @CurrentUser() user: UserEntity,
  ): Comment {
    return this.commentsService.create(input.content, input.postId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  deleteComment(@Args('id', { type: () => ID }) id: string): boolean {
    return this.commentsService.delete(id);
  }

  @ResolveField(() => User, { nullable: true })
  author(@Parent() comment: Comment): User | undefined {
    return this.usersService.findById(comment.authorId);
  }
}
