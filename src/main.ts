import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// punto de entrada de la app
// bootstrap -> main
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
