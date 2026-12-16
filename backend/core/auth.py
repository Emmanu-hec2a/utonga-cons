from knox.auth import TokenAuthentication
from rest_framework.exceptions import AuthenticationFailed


class OptionalTokenAuthentication(TokenAuthentication):
    """Default authenticator for the API.

    A stale/invalid token is treated as "anonymous" instead of failing with 401,
    so public (AllowAny) endpoints keep working for browsers holding an expired
    staff token. Endpoints that need login still reject anonymous users via their
    permission classes, and staff viewsets set TokenAuthentication explicitly.
    """

    def authenticate(self, request):
        try:
            return super().authenticate(request)
        except AuthenticationFailed:
            return None
