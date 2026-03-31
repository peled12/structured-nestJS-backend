import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';
import { SuccessInterceptor } from './common/interceptor/success.interceptor';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // apply global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove extra properties
      forbidNonWhitelisted: true, // throw if extra propertie sent
      transform: true, // auto transform types
    }),
  );

  // apply global filter
  app.useGlobalFilters(new GlobalExceptionFilter());

  // apply global interceptor
  app.useGlobalInterceptors(new SuccessInterceptor());

  console.log('App is running');

  await app.listen(3000);
}
bootstrap();

/*
איך נמנע הכנסת 2 משתמשים עם אותו אימייל:
בגלל שבסכמה השדה אימייל הוא יחודי, אז ברגע שיש הכנסה עם אימייל  מסויים,
הוא שומר את המייל הזה עד שההכנסה תיגמר, וכל הכנסה נוספת שקוראת בזמן ההכנסה הראשונה,
(נועל את ערך האימייל) שלה אותו אימייל שמור, תחוסם, ע שההכנסה תיגמר,
ואז כבר האימייל יהיה שמור כרגיל ויתקבל שגיאה של אימייל קיים

*/
