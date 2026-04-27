'use strict';

var require$$0 = require('react');

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production = {};

/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_production;

function requireReactJsxRuntime_production () {
	if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
	hasRequiredReactJsxRuntime_production = 1;
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
	  var key = null;
	  void 0 !== maybeKey && (key = "" + maybeKey);
	  void 0 !== config.key && (key = "" + config.key);
	  if ("key" in config) {
	    maybeKey = {};
	    for (var propName in config)
	      "key" !== propName && (maybeKey[propName] = config[propName]);
	  } else maybeKey = config;
	  config = maybeKey.ref;
	  return {
	    $$typeof: REACT_ELEMENT_TYPE,
	    type: type,
	    key: key,
	    ref: void 0 !== config ? config : null,
	    props: maybeKey
	  };
	}
	reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
	reactJsxRuntime_production.jsx = jsxProd;
	reactJsxRuntime_production.jsxs = jsxProd;
	return reactJsxRuntime_production;
}

var reactJsxRuntime_development = {};

/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_development;

function requireReactJsxRuntime_development () {
	if (hasRequiredReactJsxRuntime_development) return reactJsxRuntime_development;
	hasRequiredReactJsxRuntime_development = 1;
	"production" !== process.env.NODE_ENV &&
	  (function () {
	    function getComponentNameFromType(type) {
	      if (null == type) return null;
	      if ("function" === typeof type)
	        return type.$$typeof === REACT_CLIENT_REFERENCE
	          ? null
	          : type.displayName || type.name || null;
	      if ("string" === typeof type) return type;
	      switch (type) {
	        case REACT_FRAGMENT_TYPE:
	          return "Fragment";
	        case REACT_PROFILER_TYPE:
	          return "Profiler";
	        case REACT_STRICT_MODE_TYPE:
	          return "StrictMode";
	        case REACT_SUSPENSE_TYPE:
	          return "Suspense";
	        case REACT_SUSPENSE_LIST_TYPE:
	          return "SuspenseList";
	        case REACT_ACTIVITY_TYPE:
	          return "Activity";
	      }
	      if ("object" === typeof type)
	        switch (
	          ("number" === typeof type.tag &&
	            console.error(
	              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
	            ),
	          type.$$typeof)
	        ) {
	          case REACT_PORTAL_TYPE:
	            return "Portal";
	          case REACT_CONTEXT_TYPE:
	            return type.displayName || "Context";
	          case REACT_CONSUMER_TYPE:
	            return (type._context.displayName || "Context") + ".Consumer";
	          case REACT_FORWARD_REF_TYPE:
	            var innerType = type.render;
	            type = type.displayName;
	            type ||
	              ((type = innerType.displayName || innerType.name || ""),
	              (type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef"));
	            return type;
	          case REACT_MEMO_TYPE:
	            return (
	              (innerType = type.displayName || null),
	              null !== innerType
	                ? innerType
	                : getComponentNameFromType(type.type) || "Memo"
	            );
	          case REACT_LAZY_TYPE:
	            innerType = type._payload;
	            type = type._init;
	            try {
	              return getComponentNameFromType(type(innerType));
	            } catch (x) {}
	        }
	      return null;
	    }
	    function testStringCoercion(value) {
	      return "" + value;
	    }
	    function checkKeyStringCoercion(value) {
	      try {
	        testStringCoercion(value);
	        var JSCompiler_inline_result = !1;
	      } catch (e) {
	        JSCompiler_inline_result = true;
	      }
	      if (JSCompiler_inline_result) {
	        JSCompiler_inline_result = console;
	        var JSCompiler_temp_const = JSCompiler_inline_result.error;
	        var JSCompiler_inline_result$jscomp$0 =
	          ("function" === typeof Symbol &&
	            Symbol.toStringTag &&
	            value[Symbol.toStringTag]) ||
	          value.constructor.name ||
	          "Object";
	        JSCompiler_temp_const.call(
	          JSCompiler_inline_result,
	          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
	          JSCompiler_inline_result$jscomp$0
	        );
	        return testStringCoercion(value);
	      }
	    }
	    function getTaskName(type) {
	      if (type === REACT_FRAGMENT_TYPE) return "<>";
	      if (
	        "object" === typeof type &&
	        null !== type &&
	        type.$$typeof === REACT_LAZY_TYPE
	      )
	        return "<...>";
	      try {
	        var name = getComponentNameFromType(type);
	        return name ? "<" + name + ">" : "<...>";
	      } catch (x) {
	        return "<...>";
	      }
	    }
	    function getOwner() {
	      var dispatcher = ReactSharedInternals.A;
	      return null === dispatcher ? null : dispatcher.getOwner();
	    }
	    function UnknownOwner() {
	      return Error("react-stack-top-frame");
	    }
	    function hasValidKey(config) {
	      if (hasOwnProperty.call(config, "key")) {
	        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
	        if (getter && getter.isReactWarning) return false;
	      }
	      return void 0 !== config.key;
	    }
	    function defineKeyPropWarningGetter(props, displayName) {
	      function warnAboutAccessingKey() {
	        specialPropKeyWarningShown ||
	          ((specialPropKeyWarningShown = true),
	          console.error(
	            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
	            displayName
	          ));
	      }
	      warnAboutAccessingKey.isReactWarning = true;
	      Object.defineProperty(props, "key", {
	        get: warnAboutAccessingKey,
	        configurable: true
	      });
	    }
	    function elementRefGetterWithDeprecationWarning() {
	      var componentName = getComponentNameFromType(this.type);
	      didWarnAboutElementRef[componentName] ||
	        ((didWarnAboutElementRef[componentName] = true),
	        console.error(
	          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
	        ));
	      componentName = this.props.ref;
	      return void 0 !== componentName ? componentName : null;
	    }
	    function ReactElement(type, key, props, owner, debugStack, debugTask) {
	      var refProp = props.ref;
	      type = {
	        $$typeof: REACT_ELEMENT_TYPE,
	        type: type,
	        key: key,
	        props: props,
	        _owner: owner
	      };
	      null !== (void 0 !== refProp ? refProp : null)
	        ? Object.defineProperty(type, "ref", {
	            enumerable: false,
	            get: elementRefGetterWithDeprecationWarning
	          })
	        : Object.defineProperty(type, "ref", { enumerable: false, value: null });
	      type._store = {};
	      Object.defineProperty(type._store, "validated", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: 0
	      });
	      Object.defineProperty(type, "_debugInfo", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: null
	      });
	      Object.defineProperty(type, "_debugStack", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugStack
	      });
	      Object.defineProperty(type, "_debugTask", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugTask
	      });
	      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
	      return type;
	    }
	    function jsxDEVImpl(
	      type,
	      config,
	      maybeKey,
	      isStaticChildren,
	      debugStack,
	      debugTask
	    ) {
	      var children = config.children;
	      if (void 0 !== children)
	        if (isStaticChildren)
	          if (isArrayImpl(children)) {
	            for (
	              isStaticChildren = 0;
	              isStaticChildren < children.length;
	              isStaticChildren++
	            )
	              validateChildKeys(children[isStaticChildren]);
	            Object.freeze && Object.freeze(children);
	          } else
	            console.error(
	              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
	            );
	        else validateChildKeys(children);
	      if (hasOwnProperty.call(config, "key")) {
	        children = getComponentNameFromType(type);
	        var keys = Object.keys(config).filter(function (k) {
	          return "key" !== k;
	        });
	        isStaticChildren =
	          0 < keys.length
	            ? "{key: someKey, " + keys.join(": ..., ") + ": ...}"
	            : "{key: someKey}";
	        didWarnAboutKeySpread[children + isStaticChildren] ||
	          ((keys =
	            0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}"),
	          console.error(
	            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
	            isStaticChildren,
	            children,
	            keys,
	            children
	          ),
	          (didWarnAboutKeySpread[children + isStaticChildren] = true));
	      }
	      children = null;
	      void 0 !== maybeKey &&
	        (checkKeyStringCoercion(maybeKey), (children = "" + maybeKey));
	      hasValidKey(config) &&
	        (checkKeyStringCoercion(config.key), (children = "" + config.key));
	      if ("key" in config) {
	        maybeKey = {};
	        for (var propName in config)
	          "key" !== propName && (maybeKey[propName] = config[propName]);
	      } else maybeKey = config;
	      children &&
	        defineKeyPropWarningGetter(
	          maybeKey,
	          "function" === typeof type
	            ? type.displayName || type.name || "Unknown"
	            : type
	        );
	      return ReactElement(
	        type,
	        children,
	        maybeKey,
	        getOwner(),
	        debugStack,
	        debugTask
	      );
	    }
	    function validateChildKeys(node) {
	      isValidElement(node)
	        ? node._store && (node._store.validated = 1)
	        : "object" === typeof node &&
	          null !== node &&
	          node.$$typeof === REACT_LAZY_TYPE &&
	          ("fulfilled" === node._payload.status
	            ? isValidElement(node._payload.value) &&
	              node._payload.value._store &&
	              (node._payload.value._store.validated = 1)
	            : node._store && (node._store.validated = 1));
	    }
	    function isValidElement(object) {
	      return (
	        "object" === typeof object &&
	        null !== object &&
	        object.$$typeof === REACT_ELEMENT_TYPE
	      );
	    }
	    var React = require$$0,
	      REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
	      REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
	      REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
	      REACT_PROFILER_TYPE = Symbol.for("react.profiler"),
	      REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
	      REACT_CONTEXT_TYPE = Symbol.for("react.context"),
	      REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
	      REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
	      REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"),
	      REACT_MEMO_TYPE = Symbol.for("react.memo"),
	      REACT_LAZY_TYPE = Symbol.for("react.lazy"),
	      REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
	      REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"),
	      ReactSharedInternals =
	        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
	      hasOwnProperty = Object.prototype.hasOwnProperty,
	      isArrayImpl = Array.isArray,
	      createTask = console.createTask
	        ? console.createTask
	        : function () {
	            return null;
	          };
	    React = {
	      react_stack_bottom_frame: function (callStackForError) {
	        return callStackForError();
	      }
	    };
	    var specialPropKeyWarningShown;
	    var didWarnAboutElementRef = {};
	    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(
	      React,
	      UnknownOwner
	    )();
	    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
	    var didWarnAboutKeySpread = {};
	    reactJsxRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
	    reactJsxRuntime_development.jsx = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        false,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	    reactJsxRuntime_development.jsxs = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        true,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	  })();
	return reactJsxRuntime_development;
}

if (process.env.NODE_ENV === 'production') {
  jsxRuntime.exports = requireReactJsxRuntime_production();
} else {
  jsxRuntime.exports = requireReactJsxRuntime_development();
}

var jsxRuntimeExports = jsxRuntime.exports;

var _excluded$5 = ["children", "variant", "size", "fullWidth", "disabled", "loading", "icon", "className"];
var Button = function Button(_ref) {
  var children = _ref.children,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'primary' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$fullWidth = _ref.fullWidth,
    fullWidth = _ref$fullWidth === void 0 ? false : _ref$fullWidth,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$loading = _ref.loading,
    loading = _ref$loading === void 0 ? false : _ref$loading,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? null : _ref$icon,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded$5);
  // Variantes de color
  var variantStyles = {
    primary: 'bg-gradient-to-br from-primary to-primary-container text-on-primary hover:shadow-lg',
    secondary: 'bg-secondary text-on-secondary hover:bg-opacity-90',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:bg-opacity-5',
    ghost: 'text-primary hover:bg-primary hover:bg-opacity-10',
    danger: 'bg-error text-on-error hover:shadow-lg'
  };

  // Tamaños
  var sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  var baseStyles = 'font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  var widthStyle = fullWidth ? 'w-full' : '';
  return /*#__PURE__*/jsxRuntimeExports.jsxs("button", _objectSpread2(_objectSpread2({
    className: "".concat(baseStyles, " ").concat(variantStyles[variant], " ").concat(sizeStyles[size], " ").concat(widthStyle, " ").concat(className),
    disabled: disabled || loading
  }, props), {}, {
    children: [loading && /*#__PURE__*/jsxRuntimeExports.jsxs("svg", {
      className: "animate-spin h-4 w-4",
      xmlns: "http://www.w3.org/2000/svg",
      fill: "none",
      viewBox: "0 0 24 24",
      children: [/*#__PURE__*/jsxRuntimeExports.jsx("circle", {
        className: "opacity-25",
        cx: "12",
        cy: "12",
        r: "10",
        stroke: "currentColor",
        strokeWidth: "4"
      }), /*#__PURE__*/jsxRuntimeExports.jsx("path", {
        className: "opacity-75",
        fill: "currentColor",
        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      })]
    }), icon && !loading && /*#__PURE__*/jsxRuntimeExports.jsx("span", {
      className: "material-symbols-outlined text-lg",
      children: icon
    }), /*#__PURE__*/jsxRuntimeExports.jsx("span", {
      children: children
    })]
  }));
};

var _excluded$4 = ["label", "type", "placeholder", "error", "icon", "iconPosition", "disabled", "className"];
var InputComponent = /*#__PURE__*/require$$0.forwardRef(function (_ref, ref) {
  var label = _ref.label,
    _ref$type = _ref.type,
    type = _ref$type === void 0 ? 'text' : _ref$type,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '' : _ref$placeholder,
    _ref$error = _ref.error,
    error = _ref$error === void 0 ? null : _ref$error,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? null : _ref$icon,
    _ref$iconPosition = _ref.iconPosition,
    iconPosition = _ref$iconPosition === void 0 ? 'left' : _ref$iconPosition,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded$4);
  var baseStyles = 'w-full px-4 py-3 bg-surface-container-low text-on-surface rounded-lg border-2 border-transparent transition-all duration-300 focus:border-primary focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/30 disabled:opacity-50 disabled:cursor-not-allowed';
  var errorStyles = error ? 'border-error bg-error-container/10' : '';
  return /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
    className: "space-y-2",
    children: [label && /*#__PURE__*/jsxRuntimeExports.jsx("label", {
      className: "block text-sm font-medium text-on-surface",
      children: label
    }), /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
      className: "relative",
      children: [icon && iconPosition === 'left' && /*#__PURE__*/jsxRuntimeExports.jsx("div", {
        className: "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none",
        children: /*#__PURE__*/jsxRuntimeExports.jsx("span", {
          className: "material-symbols-outlined text-on-surface-variant",
          children: icon
        })
      }), /*#__PURE__*/jsxRuntimeExports.jsx("input", _objectSpread2({
        ref: ref,
        type: type,
        placeholder: placeholder,
        disabled: disabled,
        className: "".concat(baseStyles, " ").concat(errorStyles, " ").concat(icon && iconPosition === 'left' ? 'pl-12' : '', " ").concat(icon && iconPosition === 'right' ? 'pr-12' : '', " ").concat(className)
      }, props)), icon && iconPosition === 'right' && /*#__PURE__*/jsxRuntimeExports.jsx("div", {
        className: "absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none",
        children: /*#__PURE__*/jsxRuntimeExports.jsx("span", {
          className: "material-symbols-outlined text-on-surface-variant",
          children: icon
        })
      })]
    }), error && /*#__PURE__*/jsxRuntimeExports.jsx("p", {
      className: "text-xs text-error font-medium",
      children: error
    })]
  });
});
InputComponent.displayName = 'Input';

var _excluded$3 = ["children", "variant", "className"];
var Card = function Card(_ref) {
  var children = _ref.children,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'base' : _ref$variant,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded$3);
  var variantStyles = {
    base: 'bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/15',
    elevated: 'bg-surface-container-lowest rounded-xl p-6 shadow-lg shadow-stone-900/10',
    outlined: 'bg-surface rounded-xl p-6 border-2 border-outline-variant',
    flat: 'bg-surface-container-low rounded-xl p-6'
  };
  return /*#__PURE__*/jsxRuntimeExports.jsx("div", _objectSpread2(_objectSpread2({
    className: "".concat(variantStyles[variant], " transition-all duration-300 ").concat(className)
  }, props), {}, {
    children: children
  }));
};

var _excluded$2 = ["children", "variant", "size", "icon", "className"];
var Badge = function Badge(_ref) {
  var children = _ref.children,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'default' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? null : _ref$icon,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded$2);
  var variantStyles = {
    "default": 'bg-surface-variant text-on-surface-variant border border-outline-variant/30',
    primary: 'bg-primary-container text-on-primary-container',
    success: 'bg-primary-fixed text-on-primary-fixed',
    warning: 'bg-secondary-fixed text-on-secondary-fixed',
    danger: 'bg-error-container text-on-error-container',
    info: 'bg-tertiary-fixed text-on-tertiary-fixed'
  };
  var sizeStyles = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };
  return /*#__PURE__*/jsxRuntimeExports.jsxs("span", _objectSpread2(_objectSpread2({
    className: "inline-flex items-center gap-1.5 rounded-full font-medium ".concat(variantStyles[variant], " ").concat(sizeStyles[size], " ").concat(className)
  }, props), {}, {
    children: [icon && /*#__PURE__*/jsxRuntimeExports.jsx("span", {
      className: "material-symbols-outlined text-sm",
      children: icon
    }), children]
  }));
};

var _excluded$1 = ["children", "variant", "icon", "onClose", "className"];
var Alert = function Alert(_ref) {
  var children = _ref.children,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'info' : _ref$variant,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? null : _ref$icon,
    _ref$onClose = _ref.onClose,
    onClose = _ref$onClose === void 0 ? null : _ref$onClose,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded$1);
  var variantStyles = {
    info: 'bg-primary-fixed/10 border border-primary/30 text-on-primary-fixed',
    success: 'bg-primary-fixed/10 border border-primary/30 text-on-primary-fixed',
    warning: 'bg-secondary-fixed/10 border border-secondary/30 text-on-secondary-fixed',
    error: 'bg-error-container/50 border border-error/30 text-on-error-container'
  };
  var iconMap = {
    info: 'info',
    success: 'check_circle',
    warning: 'warning',
    error: 'error'
  };
  return /*#__PURE__*/jsxRuntimeExports.jsxs("div", _objectSpread2(_objectSpread2({
    className: "p-4 rounded-lg flex gap-3 ".concat(variantStyles[variant], " ").concat(className)
  }, props), {}, {
    children: [(icon || iconMap[variant]) && /*#__PURE__*/jsxRuntimeExports.jsx("span", {
      className: "material-symbols-outlined flex-shrink-0 mt-0.5",
      children: icon || iconMap[variant]
    }), /*#__PURE__*/jsxRuntimeExports.jsx("div", {
      className: "flex-1",
      children: children
    }), onClose && /*#__PURE__*/jsxRuntimeExports.jsx("button", {
      onClick: onClose,
      className: "flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity",
      "aria-label": "Cerrar alerta",
      children: /*#__PURE__*/jsxRuntimeExports.jsx("span", {
        className: "material-symbols-outlined text-lg",
        children: "close"
      })
    })]
  }));
};

var _excluded = ["size", "variant", "className"];
var Spinner = function Spinner(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'primary' : _ref$variant,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = _objectWithoutProperties(_ref, _excluded);
  var sizeStyles = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };
  var colorStyles = {
    primary: 'border-primary',
    secondary: 'border-secondary',
    tertiary: 'border-tertiary',
    'on-surface': 'border-on-surface'
  };
  return /*#__PURE__*/jsxRuntimeExports.jsxs("svg", _objectSpread2(_objectSpread2({
    className: "animate-spin ".concat(sizeStyles[size], " ").concat(colorStyles[variant], " ").concat(className),
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24"
  }, props), {}, {
    children: [/*#__PURE__*/jsxRuntimeExports.jsx("circle", {
      className: "opacity-25",
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      strokeWidth: "4"
    }), /*#__PURE__*/jsxRuntimeExports.jsx("path", {
      className: "opacity-75",
      fill: "currentColor",
      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    })]
  }));
};

/**
 * Modal Component
 * Componente para diálogos modales reutilizable
 */

var Modal = function Modal(_ref) {
  var isOpen = _ref.isOpen,
    onClose = _ref.onClose,
    title = _ref.title,
    children = _ref.children,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$closeButton = _ref.closeButton,
    closeButton = _ref$closeButton === void 0 ? true : _ref$closeButton;
  var sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };
  if (!isOpen) return null;
  return /*#__PURE__*/jsxRuntimeExports.jsx("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
    children: /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
      className: "bg-white rounded-xl shadow-2xl p-6 ".concat(sizeStyles[size]),
      children: [/*#__PURE__*/jsxRuntimeExports.jsxs("div", {
        className: "flex items-center justify-between mb-4",
        children: [/*#__PURE__*/jsxRuntimeExports.jsx("h2", {
          className: "text-xl font-bold text-on-surface",
          children: title
        }), closeButton && /*#__PURE__*/jsxRuntimeExports.jsx("button", {
          onClick: onClose,
          className: "text-on-surface-variant hover:text-on-surface transition-colors",
          "aria-label": "Cerrar modal",
          children: /*#__PURE__*/jsxRuntimeExports.jsx("span", {
            className: "text-2xl",
            children: "\xD7"
          })
        })]
      }), /*#__PURE__*/jsxRuntimeExports.jsx("div", {
        className: "text-on-surface",
        children: children
      })]
    })
  });
};

/**
 * Avatar Component
 * Avatar con iniciales para proteger datos sensibles
 */

var createInitialAvatar = function createInitialAvatar(name) {
  if (!name) return {
    initials: '?',
    color: '#999'
  };
  var parts = name.trim().split(' ');
  var initials = parts.map(function (part) {
    return part.charAt(0).toUpperCase();
  }).slice(0, 2).join('');

  // Hash del nombre para generar un color consistente
  var hash = 0;
  for (var i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  var hue = Math.abs(hash) % 360;
  var color = "hsl(".concat(hue, ", 70%, 50%)");
  return {
    initials: initials,
    color: color
  };
};
var Avatar = function Avatar(_ref) {
  var name = _ref.name,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var _createInitialAvatar = createInitialAvatar(name),
    initials = _createInitialAvatar.initials,
    color = _createInitialAvatar.color;
  var sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  };
  return /*#__PURE__*/jsxRuntimeExports.jsx("div", {
    className: "\n        ".concat(sizeClasses[size], "\n        rounded-full\n        flex items-center justify-center\n        font-bold text-white\n        shadow-md\n        ").concat(className, "\n      "),
    style: {
      backgroundColor: color
    },
    title: "Iniciales: ".concat(initials),
    children: initials
  });
};

var FileUpload = function FileUpload(_ref) {
  var _ref$accept = _ref.accept,
    accept = _ref$accept === void 0 ? '.pdf,.docx,.doc' : _ref$accept,
    _ref$maxSize = _ref.maxSize,
    maxSize = _ref$maxSize === void 0 ? 10 * 1024 * 1024 : _ref$maxSize,
    _ref$multiple = _ref.multiple,
    multiple = _ref$multiple === void 0 ? false : _ref$multiple,
    _ref$onChange = _ref.onChange,
    onChange = _ref$onChange === void 0 ? function () {} : _ref$onChange,
    _ref$label = _ref.label,
    label = _ref$label === void 0 ? 'Subir archivo' : _ref$label,
    _ref$description = _ref.description,
    description = _ref$description === void 0 ? 'Arrastra aquí o haz clic para seleccionar' : _ref$description,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var _useState = require$$0.useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isDragging = _useState2[0],
    setIsDragging = _useState2[1];
  var _useState3 = require$$0.useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    files = _useState4[0],
    setFiles = _useState4[1];
  var _useState5 = require$$0.useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var fileInputRef = require$$0.useRef(null);
  var validateFiles = function validateFiles(fileList) {
    setError(null);
    var newFiles = Array.from(fileList);
    var validFiles = [];
    newFiles.forEach(function (file) {
      // Validar tipo de archivo
      var allowedTypes = accept.split(',').map(function (t) {
        return t.trim();
      });
      var fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      if (!allowedTypes.some(function (type) {
        return fileExtension.includes(type.replace('*', ''));
      })) {
        setError("Archivo \"".concat(file.name, "\" no permitido. Solo: ").concat(accept));
        return;
      }

      // Validar tamaño
      if (file.size > maxSize) {
        setError("Archivo \"".concat(file.name, "\" demasiado grande. M\xE1ximo: ").concat((maxSize / 1024 / 1024).toFixed(1), "MB"));
        return;
      }
      validFiles.push(file);
    });
    if (validFiles.length > 0) {
      var updatedFiles = multiple ? [].concat(_toConsumableArray(files), validFiles) : validFiles;
      setFiles(updatedFiles);
      onChange(updatedFiles);
    }
  };
  var handleDragOver = function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  var handleDragLeave = function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  var handleDrop = function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    var droppedFiles = e.dataTransfer.files;
    validateFiles(droppedFiles);
  };
  var handleFileSelect = function handleFileSelect(e) {
    var selectedFiles = e.target.files;
    validateFiles(selectedFiles);
  };
  var removeFile = function removeFile(index) {
    var updatedFiles = files.filter(function (_, i) {
      return i !== index;
    });
    setFiles(updatedFiles);
    onChange(updatedFiles);
  };
  return /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
    className: "space-y-4 ".concat(className),
    children: [label && /*#__PURE__*/jsxRuntimeExports.jsx("label", {
      className: "block text-sm font-medium text-on-surface",
      children: label
    }), /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
      onDragOver: handleDragOver,
      onDragLeave: handleDragLeave,
      onDrop: handleDrop,
      onClick: function onClick() {
        var _fileInputRef$current;
        return (_fileInputRef$current = fileInputRef.current) === null || _fileInputRef$current === void 0 ? void 0 : _fileInputRef$current.click();
      },
      className: "\n          p-8 border-2 border-dashed rounded-lg transition-all cursor-pointer\n          ".concat(isDragging ? 'border-primary bg-primary/5' : 'border-outline-variant bg-surface-container-low hover:bg-surface-container', "\n        "),
      children: [/*#__PURE__*/jsxRuntimeExports.jsx("input", {
        ref: fileInputRef,
        type: "file",
        accept: accept,
        multiple: multiple,
        onChange: handleFileSelect,
        className: "hidden"
      }), /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
        className: "text-center",
        children: [/*#__PURE__*/jsxRuntimeExports.jsx("span", {
          className: "material-symbols-outlined text-4xl text-primary mb-2 block",
          children: "cloud_upload"
        }), /*#__PURE__*/jsxRuntimeExports.jsx("p", {
          className: "font-medium text-on-surface",
          children: description
        }), /*#__PURE__*/jsxRuntimeExports.jsxs("p", {
          className: "text-sm text-on-surface-variant mt-1",
          children: ["Tipos permitidos: ", accept]
        })]
      })]
    }), error && /*#__PURE__*/jsxRuntimeExports.jsx(Alert, {
      variant: "error",
      onClose: function onClose() {
        return setError(null);
      },
      children: error
    }), files.length > 0 && /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
      className: "space-y-2",
      children: [/*#__PURE__*/jsxRuntimeExports.jsxs("h4", {
        className: "text-sm font-medium text-on-surface",
        children: ["Archivos seleccionados (", files.length, ")"]
      }), /*#__PURE__*/jsxRuntimeExports.jsx("ul", {
        className: "space-y-2",
        children: files.map(function (file, index) {
          return /*#__PURE__*/jsxRuntimeExports.jsxs("li", {
            className: "flex items-center justify-between p-3 bg-surface-container-low rounded-lg border border-outline-variant/30",
            children: [/*#__PURE__*/jsxRuntimeExports.jsxs("div", {
              className: "flex items-center gap-2",
              children: [/*#__PURE__*/jsxRuntimeExports.jsx("span", {
                className: "material-symbols-outlined text-primary",
                children: "insert_drive_file"
              }), /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
                children: [/*#__PURE__*/jsxRuntimeExports.jsx("p", {
                  className: "text-sm font-medium text-on-surface",
                  children: file.name
                }), /*#__PURE__*/jsxRuntimeExports.jsxs("p", {
                  className: "text-xs text-on-surface-variant",
                  children: [(file.size / 1024).toFixed(2), " KB"]
                })]
              })]
            }), /*#__PURE__*/jsxRuntimeExports.jsx("button", {
              onClick: function onClick() {
                return removeFile(index);
              },
              className: "text-on-surface-variant hover:text-error transition-colors",
              "aria-label": "Eliminar archivo",
              children: /*#__PURE__*/jsxRuntimeExports.jsx("span", {
                className: "material-symbols-outlined",
                children: "close"
              })
            })]
          }, "".concat(file.name, "-").concat(index));
        })
      })]
    })]
  });
};

var TextArea = function TextArea(_ref) {
  var label = _ref.label,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '' : _ref$placeholder,
    _ref$value = _ref.value,
    value = _ref$value === void 0 ? '' : _ref$value,
    _ref$onChange = _ref.onChange,
    _onChange = _ref$onChange === void 0 ? function () {} : _ref$onChange,
    _ref$error = _ref.error,
    error = _ref$error === void 0 ? '' : _ref$error,
    _ref$required = _ref.required,
    required = _ref$required === void 0 ? false : _ref$required,
    _ref$rows = _ref.rows,
    rows = _ref$rows === void 0 ? 4 : _ref$rows,
    _ref$maxLength = _ref.maxLength,
    maxLength = _ref$maxLength === void 0 ? null : _ref$maxLength,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$helper = _ref.helper,
    helper = _ref$helper === void 0 ? '' : _ref$helper;
  var _useState = require$$0.useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isFocused = _useState2[0],
    setIsFocused = _useState2[1];
  return /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
    className: className,
    children: [label && /*#__PURE__*/jsxRuntimeExports.jsxs("label", {
      className: "block text-sm font-semibold text-on-surface mb-2",
      children: [label, required && /*#__PURE__*/jsxRuntimeExports.jsx("span", {
        className: "text-error ml-1",
        children: "*"
      })]
    }), /*#__PURE__*/jsxRuntimeExports.jsx("textarea", {
      value: value,
      onChange: function onChange(e) {
        return _onChange(e.target.value);
      },
      onFocus: function onFocus() {
        return setIsFocused(true);
      },
      onBlur: function onBlur() {
        return setIsFocused(false);
      },
      placeholder: placeholder,
      rows: rows,
      maxLength: maxLength,
      disabled: disabled,
      className: "\n          w-full px-4 py-2 rounded-lg border-2 font-sans\n          transition-all duration-200 resize-none\n          placeholder:text-on-surface-variant\n          disabled:bg-surface-container-low disabled:text-on-surface-variant disabled:cursor-not-allowed\n          ".concat(error ? 'border-error text-error focus:border-error focus:outline-none' : isFocused ? 'border-primary focus:outline-none' : 'border-outline-variant', "\n        ")
    }), /*#__PURE__*/jsxRuntimeExports.jsxs("div", {
      className: "mt-2 flex justify-between items-start",
      children: [/*#__PURE__*/jsxRuntimeExports.jsx("p", {
        className: "text-xs ".concat(error ? 'text-error' : 'text-on-surface-variant'),
        children: error || helper
      }), maxLength && /*#__PURE__*/jsxRuntimeExports.jsxs("span", {
        className: "text-xs text-on-surface-variant",
        children: [value.length, "/", maxLength]
      })]
    })]
  });
};

exports.Alert = Alert;
exports.Avatar = Avatar;
exports.Badge = Badge;
exports.Button = Button;
exports.Card = Card;
exports.FileUpload = FileUpload;
exports.Input = InputComponent;
exports.Modal = Modal;
exports.Spinner = Spinner;
exports.TextArea = TextArea;
//# sourceMappingURL=index.js.map
