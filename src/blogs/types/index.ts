import { BlogInputDto } from '../dto/blog-input.dto';

export interface Blog extends BlogInputDto {
  id: string;
  isMembership: boolean;
  createdAt: string;
}
