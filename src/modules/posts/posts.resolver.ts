import { Resolver, Query, Mutation, Subscription, Args, ID, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Post } from './models/post.model';
import { PostsService, pubSub } from './posts.service';
import { CreatePostInput } from './dto/create-post.input';
import { UpdatePostInput } from './dto/update-post.input';
import { User } from '../users/models/user.model';
import { UsersService } from '../users/users.service';
import { GqlAuthGuard } from '../../common/guards/gql-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserEntity } from '../users/users.service';

@Resolver(() => Post)
export class PostsResolver {
  constructor(
    private readonly postsService: PostsService,
    private readonly usersService: UsersService,
  ) {}

  @Query(() => [Post])
  posts(): Post[] {
    return this.postsService.findAll();
  }

  @Query(() => Post, { nullable: true })
  post(@Args('id', { type: () => ID }) id: string): Post | undefined {
    return this.postsService.findById(id);
  }

  @Mutation(() => Post)
  @UseGuards(GqlAuthGuard)
  createPost(
    @Args('input') input: CreatePostInput,
    @CurrentUser() user: UserEntity,
  ): Post {
    return this.postsService.create(input.title, input.content, user.id);
  }

  @Mutation(() => Post)
  @UseGuards(GqlAuthGuard)
  updatePost(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdatePostInput,
  ): Post {
    return this.postsService.update(id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  deletePost(@Args('id', { type: () => ID }) id: string): boolean {
    return this.postsService.delete(id);
  }

  @Subscription(() => Post)
  postCreated() {
    return pubSub.asyncIterator('POST_CREATED');
  }

  @ResolveField(() => User, { nullable: true })
  author(@Parent() post: Post): User | undefined {
    return this.usersService.findById(post.authorId);
  }
}
