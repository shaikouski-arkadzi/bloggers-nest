import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Преобразует обычный JavaScript-объект в экземпляр класса DTO. Также преобразовывает параметры маршрута(строка в число)
      whitelist: true, // Удаляет входящие поля, у которых нет декораторов
    }),
  );
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
