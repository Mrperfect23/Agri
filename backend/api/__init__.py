# API package

# Attempt to alias `api.views` to `api.views_patched` so existing imports
# (`from . import views`) continue to work while avoiding import-time ML
# dependency issues. If `views_patched` can't be imported, we fall back to
# the original `views` module.
try:
    import sys
    import importlib
    __pkg = __package__ if __package__ else 'api'
    alias_name = __pkg + '.views'
    target_name = __pkg + '.views_patched'
    try:
        mod = importlib.import_module(target_name)
        sys.modules[alias_name] = mod
    except Exception:
        try:
            mod = importlib.import_module(__pkg + '.views')
            sys.modules[alias_name] = mod
        except Exception:
            pass
except Exception:
    pass

