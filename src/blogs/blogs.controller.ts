import {
  Body,
  Controller,
  InternalServerErrorException,
  Post,
} from '@nestjs/common';
import { BlogsService } from './application/blogs.service';
import { BlogsCommandRepository } from './repositories/blogs-command.repository';
import { type BlogInputDto } from './dto/blog-input.dto';
import { BlogViewDto } from './dto/blog-view.dto';
import { mapBlogDocumentToBlogViewDto } from './mappers';

@Controller('blogs')
export class BlogsController {
  constructor(
    private readonly blogsService: BlogsService,
    private readonly blogsCommandRepository: BlogsCommandRepository,
  ) {}

  @Post()
  async createBlog(@Body() input: BlogInputDto): Promise<BlogViewDto> {
    const id = await this.blogsService.createBlog(input);

    const blog = await this.blogsCommandRepository.findById(id);

    if (!blog) {
      throw new InternalServerErrorException();
    }

    return mapBlogDocumentToBlogViewDto(blog);
  }
}
