import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BlogModel, type BlogModelType } from '../db/blog.model';
import { BlogsCommandRepository } from '../repositories/blogs-command.repository';
import { BlogInputDto } from '../dto/blog-input.dto';

@Injectable()
export class BlogsService {
  constructor(
    @InjectModel(BlogModel.name)
    private readonly blogModel: BlogModelType,
    private readonly blogsCommandRepository: BlogsCommandRepository,
  ) {}

  async createBlog(input: BlogInputDto): Promise<string> {
    const blog = this.blogModel.createBlog(input);

    await this.blogsCommandRepository.save(blog);

    return blog._id.toString();
  }
}
