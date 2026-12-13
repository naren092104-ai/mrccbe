interface PagesMiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

const APEX_HOST = 'mrccbe.in';
const WWW_HOST = 'www.mrccbe.in';

export async function onRequest({ request, next }: PagesMiddlewareContext): Promise<Response> {
  const url = new URL(request.url);

  if (url.hostname === APEX_HOST) {
    url.hostname = WWW_HOST;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  return next();
}
