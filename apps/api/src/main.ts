import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: false });

  const webUrl = process.env.WEB_URL ?? 'http://localhost:5173';
  app.enableCors({
    origin: webUrl,
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
