import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';
import { BlogInputDto } from '../dto/blog-input.dto';

export type BlogDocument = HydratedDocument<BlogModel>;

@Schema({ collection: 'blogs' })
export class BlogModel {
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  websiteUrl: string;

  @Prop()
  isMembership: boolean;

  @Prop()
  createdAt: string;

  static createBlog(this: Model<BlogModel>, input: BlogInputDto): BlogDocument {
    return new this({
      name: input.name,
      description: input.description,
      websiteUrl: input.websiteUrl,
      isMembership: false,
      createdAt: new Date().toISOString(),
    });
  }
}

export const BlogSchema = SchemaFactory.createForClass(BlogModel);

BlogSchema.loadClass(BlogModel);

export type BlogModelType = Model<BlogModel> &
  Omit<typeof BlogModel, 'prototype'>;
