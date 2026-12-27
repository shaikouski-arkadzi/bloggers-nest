import { Module } from '@nestjs/common';
import { BlogsController } from './blogs.controller';
import { BlogsService } from './application/blogs.service';
import { BlogsCommandRepository } from './repositories/blogs-command.repository';
import { BlogsQueryRepository } from './repositories/blogs-query.repository';

@Module({
  controllers: [BlogsController],
  providers: [BlogsService, BlogsCommandRepository, BlogsQueryRepository],
})
export class BlogsModule {}
