import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
  BlogModel,
  type BlogDocument,
  type BlogModelType,
} from '../db/blog.model';

@Injectable()
export class BlogsCommandRepository {
  constructor(
    @InjectModel(BlogModel.name)
    private readonly blogModel: BlogModelType,
  ) {}

  async save(blog: BlogDocument): Promise<string> {
    try {
      const savedBlog = await blog.save();

      return savedBlog._id.toString();
    } catch (error) {
      console.error('[blogs.save] Ошибка сохранения', error);
      throw error;
    }
  }

  async findById(id: string): Promise<BlogDocument | null> {
    return this.blogModel.findById(id).exec();
  }
}
