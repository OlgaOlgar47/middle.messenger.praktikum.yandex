export type Locale = "ru" | "es";

const LOCALE_KEY = "uruschat-locale";

const ru = {
  language: "Язык",
  introPhrase: "Объединяя семьи через континенты",
  loginTitle: "Вход",
  loginLabel: "Логин",
  loginPlaceholder: "ivanivanov",
  passwordLabel: "Пароль",
  passwordPlaceholder: "********",
  showPassword: "Показать пароль",
  hidePassword: "Скрыть пароль",
  loginSubmit: "Войти",
  noAccount: "Нет аккаунта?",
  loginSuccess: "Успешный вход!",
  loginError: "Ошибка входа. Проверьте данные.",
  profileLoading: "Загрузка...",
  email: "Почта",
  firstName: "Имя",
  lastName: "Фамилия",
  displayName: "Имя в чате",
  phone: "Телефон",
  editData: "Изменить данные",
  changePassword: "Изменить пароль",
  logout: "Выйти",
  back: "Назад",
  logoutSuccess: "Вы успешно вышли из системы",
  logoutError: "Ошибка при выходе",
  avatarType: "Пожалуйста, выберите изображение",
  avatarSize: "Размер файла не должен превышать 5MB",
  avatarError: "Ошибка при обновлении аватара",
  avatarAlt: "Аватар",
  fieldRequired: "Поле обязательно для заполнения",
  nameError: "Первая буква заглавная, латиница или кириллица, только дефис",
  loginRule: "Логин (3-20 символов) или email",
  emailRule: "Латиница, @ и точка после, буквы перед точкой",
  passwordLength: "Длина должна быть от 8 до 40 символов",
  passwordUpper: "Должен быть хотя бы 1 заглавный символ",
  passwordDigit: "Должна быть хотя бы 1 цифра",
  phoneRule: "10-15 цифр, может начинаться с +",
  messageEmpty: "Сообщение не должно быть пустым",
  alreadyInSystem: "Пользователь уже в системе",
  loginExists: "Такой логин уже занят",
  emailExists: "Такая почта уже занята",
  sessionExpired: "Сессия истекла. Войдите снова",
  wrongPassword: "Неверный пароль",
  networkError: "Нет соединения с сервером",
  timeoutError: "Сервер не ответил вовремя",
  requestAborted: "Запрос прерван",
  passwordMismatch: "Пароли не совпадают",
  registerTitle: "Регистрация",
  registerSubmit: "Зарегистрироваться",
  haveAccount: "Войдите",
  registerSuccess: "Регистрация успешна!",
  repeatPassword: "Повторите пароль",
  firstNamePlaceholder: "Иван",
  lastNamePlaceholder: "Иванов",
  phonePlaceholder: "+7 (999) 999-99-99",
  emailPlaceholder: "example@mail.com",
  registerError: "Ошибка регистрации",
  fillAll: "Заполните все поля",
  profileMissing: "Данные пользователя не загружены",
  profileUpdateError: "Ошибка при обновлении профиля",
  passwordChangeError: "Ошибка изменения пароля",
  chatConnectError: "Ошибка подключения к чату",
  pickChatToSend: "Выберите чат для отправки сообщения",
  messageSendError: "Ошибка отправки сообщения",
  chatsLoadError: "Ошибка загрузки чатов",
  chatCreateError: "Ошибка создания чата",
  addUserError: "Не удалось добавить человека",
  addUsersError: "Не удалось добавить человека",
  removeUserError: "Не удалось убрать человека",
  chatUsersError: "Ошибка загрузки пользователей чата",
  tokenError: "Ошибка получения токена",
  userNotFound: "Пользователь с логином «{login}» не найден",
  profile: "Профиль",
  search: "Поиск",
  createChat: "Создать чат",
  personField: "Имя или логин",
  personMissing: "Такого человека нет",
  noChats: "Нет чатов. Создайте новый чат!",
  nothingFound: "Ничего не найдено",
  noMessages: "Нет сообщений",
  members: "Участники",
  chatMenu: "Меню чата",
  addUser: "Добавить человека",
  removeUser: "Убрать человека",
  renameChat: "Изменить имя чата",
  deleteChat: "Удалить чат",
  renameChatTitle: "Изменить имя чата",
  deleteChatTitle: "Удалить чат?",
  deleteChatMessage: "Чат и все сообщения исчезнут у всех участников.",
  save: "Сохранить",
  chatRenamed: "Название изменено",
  chatDeleted: "Чат удалён",
  chatRenameError: "Не удалось изменить название",
  chatDeleteError: "Не удалось удалить чат",
  emptyThread: "Сообщения будут отображаться здесь",
  messagePlaceholder: "Введите сообщение",
  originalHint: "нажмите, чтобы увидеть оригинал",
  send: "Отправить",
  pickChat: "Выберите чат для начала общения",
  createChatTitle: "Новый чат",
  addUserTitle: "Добавить человека",
  removeUserTitle: "Убрать человека",
  chatName: "Название чата",
  userLogin: "Логин пользователя",
  chatNamePlaceholder: "Введите название чата",
  userLoginPlaceholder: "Имя, фамилия или логин",
  nobodyFound: "Никого не нашли",
  pickFromList: "Выберите человека из списка",
  inChat: "уже в чате",
  create: "Создать",
  add: "Добавить",
  remove: "Удалить",
  alreadyInChat: "Этот человек уже в чате",
  onePerson: "В чате может быть только один человек",
  userAdded: "Человек добавлен",
  notInChat: "Этого человека нет в чате",
  userRemoved: "Человек убран",
  yesterday: "Вчера",
  loading: "Загрузка...",
  chatCreated: "Чат успешно создан",
  messageSent: "отправлено",
  messageRead: "прочитано",
  profileSettings: "Настройки профиля",
  saveChanges: "Сохранить изменения",
  enterFirstName: "Введите имя",
  enterLastName: "Введите фамилию",
  enterDisplayName: "Введите имя в чате",
  enterLogin: "Введите логин",
  enterEmail: "Введите почту",
  enterPhone: "Введите телефон",
  profileUpdated: "Профиль успешно обновлен",
  avatarUpdated: "Аватар успешно обновлен",
  oldPassword: "Старый пароль",
  newPassword: "Новый пароль",
  oldPasswordPlaceholder: "Введите старый пароль",
  newPasswordPlaceholder: "Введите новый пароль",
  passwordChanged: "Пароль успешно изменен",
};

const es: typeof ru = {
  language: "Idioma",
  introPhrase: "Uniendo familias a través de los continentes",
  loginTitle: "Iniciar sesión",
  loginLabel: "Usuario",
  loginPlaceholder: "juangarcia",
  passwordLabel: "Contraseña",
  passwordPlaceholder: "********",
  showPassword: "Mostrar contraseña",
  hidePassword: "Ocultar contraseña",
  loginSubmit: "Entrar",
  noAccount: "¿No tienes cuenta?",
  loginSuccess: "¡Sesión iniciada!",
  loginError: "Error de acceso. Revisa los datos.",
  profileLoading: "Cargando...",
  email: "Correo",
  firstName: "Nombre",
  lastName: "Apellido",
  displayName: "Nombre en el chat",
  phone: "Teléfono",
  editData: "Editar datos",
  changePassword: "Cambiar contraseña",
  logout: "Salir",
  back: "Atrás",
  logoutSuccess: "Sesión cerrada",
  logoutError: "Error al salir",
  avatarType: "Elige una imagen",
  avatarSize: "El archivo no debe superar 5MB",
  avatarError: "No se pudo actualizar la foto",
  avatarAlt: "Avatar",
  fieldRequired: "El campo es obligatorio",
  nameError: "La primera letra en mayúscula, solo letras y un guion",
  loginRule: "Usuario (3-20 caracteres) o correo",
  emailRule: "Letras, @ y un punto, con letras antes del punto",
  passwordLength: "Debe tener de 8 a 40 caracteres",
  passwordUpper: "Debe haber al menos 1 mayúscula",
  passwordDigit: "Debe haber al menos 1 número",
  phoneRule: "De 10 a 15 dígitos, puede empezar con +",
  messageEmpty: "El mensaje no puede estar vacío",
  alreadyInSystem: "El usuario ya está en el sistema",
  loginExists: "Ese usuario ya está ocupado",
  emailExists: "Ese correo ya está ocupado",
  sessionExpired: "La sesión expiró. Entra de nuevo",
  wrongPassword: "Contraseña incorrecta",
  networkError: "No hay conexión con el servidor",
  timeoutError: "El servidor no respondió a tiempo",
  requestAborted: "La solicitud se interrumpió",
  passwordMismatch: "Las contraseñas no coinciden",
  registerTitle: "Registro",
  registerSubmit: "Registrarse",
  haveAccount: "Entrá",
  registerSuccess: "¡Registro listo!",
  repeatPassword: "Repetí la contraseña",
  firstNamePlaceholder: "Juan",
  lastNamePlaceholder: "García",
  phonePlaceholder: "+598 99 123 456",
  emailPlaceholder: "ejemplo@mail.com",
  registerError: "Error de registro",
  fillAll: "Completa todos los campos",
  profileMissing: "No se cargaron los datos del usuario",
  profileUpdateError: "No se pudo actualizar el perfil",
  passwordChangeError: "No se pudo cambiar la contraseña",
  chatConnectError: "No se pudo conectar al chat",
  pickChatToSend: "Elige un chat para enviar el mensaje",
  messageSendError: "No se pudo enviar el mensaje",
  chatsLoadError: "No se pudieron cargar los chats",
  chatCreateError: "No se pudo crear el chat",
  addUserError: "No se pudo agregar a la persona",
  addUsersError: "No se pudo agregar a la persona",
  removeUserError: "No se pudo sacar a la persona",
  chatUsersError: "No se pudieron cargar los participantes",
  tokenError: "No se pudo obtener el token",
  userNotFound: "No se encontró el usuario «{login}»",
  profile: "Perfil",
  search: "Buscar",
  createChat: "Crear chat",
  personField: "Nombre o usuario",
  personMissing: "No se encontró a esa persona",
  noChats: "No hay chats. ¡Crea uno nuevo!",
  nothingFound: "No se encontró nada",
  noMessages: "Sin mensajes",
  members: "Participantes",
  chatMenu: "Menú del chat",
  addUser: "Agregar persona",
  removeUser: "Sacar persona",
  renameChat: "Cambiar el nombre",
  deleteChat: "Eliminar chat",
  renameChatTitle: "Cambiar el nombre del chat",
  deleteChatTitle: "¿Eliminar el chat?",
  deleteChatMessage: "El chat y todos los mensajes desaparecen para todos.",
  save: "Guardar",
  chatRenamed: "Nombre actualizado",
  chatDeleted: "Chat eliminado",
  chatRenameError: "No se pudo cambiar el nombre",
  chatDeleteError: "No se pudo eliminar el chat",
  emptyThread: "Los mensajes aparecerán aquí",
  messagePlaceholder: "Escribe un mensaje",
  originalHint: "tocá para ver el original",
  send: "Enviar",
  pickChat: "Elige un chat para empezar",
  createChatTitle: "Nuevo chat",
  addUserTitle: "Agregar persona",
  removeUserTitle: "Sacar a la persona",
  chatName: "Nombre del chat",
  userLogin: "Usuario",
  chatNamePlaceholder: "Ingresa el nombre del chat",
  userLoginPlaceholder: "Nombre, apellido o usuario",
  nobodyFound: "No hay coincidencias",
  pickFromList: "Elige a la persona de la lista",
  inChat: "ya está",
  create: "Crear",
  add: "Agregar",
  remove: "Eliminar",
  alreadyInChat: "Esta persona ya está en el chat",
  onePerson: "Este chat ya tiene una persona",
  userAdded: "Persona agregada",
  notInChat: "Esa persona no está en el chat",
  userRemoved: "Persona eliminada",
  yesterday: "Ayer",
  loading: "Cargando...",
  chatCreated: "Chat creado",
  messageSent: "enviado",
  messageRead: "leído",
  profileSettings: "Datos del perfil",
  saveChanges: "Guardar cambios",
  enterFirstName: "Ingresa el nombre",
  enterLastName: "Ingresa el apellido",
  enterDisplayName: "Ingresa el nombre en el chat",
  enterLogin: "Ingresa el usuario",
  enterEmail: "Ingresa el correo",
  enterPhone: "Ingresa el teléfono",
  profileUpdated: "Perfil actualizado",
  avatarUpdated: "Foto actualizada",
  oldPassword: "Contraseña actual",
  newPassword: "Contraseña nueva",
  oldPasswordPlaceholder: "Ingresa la contraseña actual",
  newPasswordPlaceholder: "Ingresa la contraseña nueva",
  passwordChanged: "Contraseña actualizada",
};

const copy = { ru, es };

type Listener = () => void;

const listeners = new Set<Listener>();

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved === "ru" || saved === "es") {
      return saved;
    }
  } catch {
    // Storage can be blocked; the device language is used instead.
  }

  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "es";
}

let locale: Locale = readInitialLocale();
document.documentElement.lang = locale;

export function getLocale(): Locale {
  return locale;
}

export function text(): typeof ru {
  return copy[locale];
}

export function setLocale(next: Locale): void {
  if (next === locale) {
    return;
  }
  locale = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem(LOCALE_KEY, next);
  } catch {
    // The choice still applies until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

export function onLocale(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const serverErrors: Record<string, keyof typeof ru> = {
  "Login or password is incorrect": "loginError",
  "User already in system": "alreadyInSystem",
  "Login already exists": "loginExists",
  "Email already exists": "emailExists",
  "Cookie is not valid": "sessionExpired",
  "Password is incorrect": "wrongPassword",
  "Network error": "networkError",
  "Request timeout": "timeoutError",
  "Request aborted": "requestAborted",
  "Chat already has a person": "onePerson",
  "User not found": "personMissing",
};

export function errorText(error: unknown, fallback: string): string {
  const message = error instanceof Error ? error.message : fallback;
  const key = serverErrors[message];
  if (key) {
    return text()[key];
  }
  if (message.startsWith("Error ")) {
    return fallback;
  }
  return message;
}

export function userNotFound(login: string): string {
  return text().userNotFound.replace("{login}", login);
}
