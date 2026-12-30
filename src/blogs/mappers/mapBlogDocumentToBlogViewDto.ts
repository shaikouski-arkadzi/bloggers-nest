import type { BlogDocument } from '../db/blog.model';
import type { BlogViewDto } from '../dto/blog-view.dto';

export function mapBlogDocumentToBlogViewDto(blog: BlogDocument): BlogViewDto {
  return {
    id: blog._id.toString(),
    name: blog.name,
    description: blog.description,
    websiteUrl: blog.websiteUrl,
    isMembership: blog.isMembership,
    createdAt: blog.createdAt,
  };
}
