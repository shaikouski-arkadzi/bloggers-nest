import { Injectable } from '@nestjs/common';
import type { BlogDocument } from '../db/blog.model';

@Injectable()
export class BlogsCommandRepository {
  async save(blog: BlogDocument): Promise<string> {
    try {
      const savedBlog = await blog.save();

      return savedBlog._id.toString();
    } catch (error) {
      console.error('[blogs.save] Ошибка сохранения', error);
      throw error;
    }
  }
}
