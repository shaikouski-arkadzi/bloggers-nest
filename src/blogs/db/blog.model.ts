import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BlogDocument = HydratedDocument<BlogModel>;

@Schema()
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
}

export const BlogSchema = SchemaFactory.createForClass(BlogModel);
