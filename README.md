אסביר חלק באנגלית כי קצת מעצבן הכתיבה מימין לשמאל
בכללי אגיד שהשתדלתי שהקוד יהיה נקי ככל האפשר, לוודא שלכל קובץ יש תפקיד אחד בלבד, יהיה אפשר בקלות להבין מה
עושה מה ולמה, ושהיה נוח להרחיב את הקוד.

i will start by explaining users. i chose to implement a mapper to avoid telling the service about the dto, so the service remains the file that only handles the code you want when talking to the db. for the same reason, instead of letting the service do the actual hashing of the password, i created seperate code for that at /common/security/password-hasher

i decided there will be an interceptor that will handle success responses, and for that i made ControllerResponse,that is the type that is sent to the interceptor. with that, the conroller can chose if it wants to just send data and let other properties be default, or customize all properties. from there, the interceptor's job is to format and send the configurated response.

i also decided to implement a global filter, who's job is to format all kinds of errors. i designed it in a way that in order to let i handle another kind of response, like validation, you only need to add the exception handler in /common/exception-handlers

i implemented the logger folder, that should handle all the logging in this app. the way it works, is when running the app with npx cross-env LOG_LEVEL=X npm run start:debug, any log (at any module) using the logger service, will be logged only if its logging level is or lower than the specified log level. this way keeps logging clean.
in the same folder, there is the logging middleware, that can be used for general debugging, and its job is to limit the use of logging service by logging general things that may help, ofc based on the log level

כמובן ששמתי דגש על כך שכל קובץ נמצא בתיקייה מתאימה, ככה שיהיה קל למצוא קבצים, וגם כל האימפורטים יעבדו בצורה
אינטואיטיבית

שוב תודה רבה על ההזמנות זה לא מובן מאליו
