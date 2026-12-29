import {
  Body,
  Controller,
  InternalServerErrorException,
  Post,
} from '@nestjs/common';
import { BlogsService } from './application/blogs.service';
import { BlogsQueryRepository } from './repositories/blogs-query.repository';
import { type BlogInputDto } from './dto/blog-input.dto';
import { Blog } from './types';

@Controller('blogs')
export class BlogsController {
  constructor(
    private readonly blogsService: BlogsService,
    private readonly blogsQueryRepository: BlogsQueryRepository,
  ) {}

  @Post()
  async createBlog(@Body() input: BlogInputDto): Promise<Blog> {
    const id = await this.blogsService.createBlog(input);

    const blog = await this.blogsQueryRepository.findById(id);

    if (!blog) {
      throw new InternalServerErrorException();
    }

    return blog;
  }
}
