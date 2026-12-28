import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogsController } from './blogs.controller';
import { BlogsService } from './application/blogs.service';
import { BlogsCommandRepository } from './repositories/blogs-command.repository';
import { BlogsQueryRepository } from './repositories/blogs-query.repository';
import { BlogModel, BlogSchema } from './db/blog.model';

@Module({
  controllers: [BlogsController],
  imports: [
    MongooseModule.forFeature([{ name: BlogModel.name, schema: BlogSchema }]),
  ],
  providers: [BlogsService, BlogsCommandRepository, BlogsQueryRepository],
})
export class BlogsModule {}
