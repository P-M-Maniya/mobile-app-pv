// eslint.config.mjs  (ESM, ESLint 9+ flat config)

import tseslint from 'typescript-eslint';

import babelParser from '@babel/eslint-parser';
import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import pluginEslintComments from 'eslint-plugin-eslint-comments';
import pluginFtFlow from 'eslint-plugin-ft-flow';
import pluginImport from 'eslint-plugin-import';
import pluginJest from 'eslint-plugin-jest';
import pluginJsxA11y from 'eslint-plugin-jsx-a11y';
import pluginPrettier from 'eslint-plugin-prettier';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginReactNative from 'eslint-plugin-react-native';
import jsoncParser from 'jsonc-eslint-parser';

export default tseslint.config(
  // ---- Replaces .eslintignore
  {
    ignores: [
      'node_modules',
      'android',
      'ios',
      'build',
      'dist',
      'coverage',
      '.yarn',
      '.pnp.*',
      '.vscode',
      '.idea',
      '*.log',
      '*.tmp',
      '*.temp',
      '.DS_Store',
    ],
  },

  // ---- Base JS + TS recommendations
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // ---- Disable rules that conflict with Prettier (equivalent to `extends: ["prettier"]`)
  prettierConfig,

  // ---- Main config for JS/TS/JSX/TSX
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2021,
        sourceType: 'module',
      },
      globals: {
        __DEV__: 'readonly', // Development mode flag
        __dirname: false, // Node.js directory path
        __fbBatchedBridgeConfig: false, // React Native bridge configuration
        AbortController: false, // Web API for aborting operations
        Blob: true, // Web API for binary data
        alert: false, // Browser alert function
        cancelAnimationFrame: false, // Cancel animation frame request
        cancelIdleCallback: false, // Cancel idle callback
        clearImmediate: true, // Clear immediate callback
        clearInterval: false, // Clear interval timer
        clearTimeout: false, // Clear timeout
        console: false, // Console logging
        document: false, // Browser document object
        ErrorUtils: false, // React Native error handling utility
        escape: false, // JavaScript escape function
        Event: false, // Event interface
        EventTarget: false, // Event target interface
        exports: false, // Node.js exports
        fetch: false, // Web API for HTTP requests
        File: true, // Web API for file handling
        FileReader: false, // Web API for reading files
        FormData: false, // Web API for form data
        global: false, // Global object
        Headers: false, // Web API for HTTP headers
        Intl: false, // Internationalization API
        Map: true, // ES6 Map object
        module: false, // Node.js module
        navigator: false, // Browser navigator object
        process: false, // Node.js process object
        Promise: true, // ES6 Promise object
        requestAnimationFrame: true, // Request animation frame
        requestIdleCallback: true, // Request idle callback
        require: false, // Node.js require function
        Set: true, // ES6 Set object
        setImmediate: true, // Immediate callback
        setInterval: false, // Set interval timer
        setTimeout: false, // Set timeout
        queueMicrotask: true, // Queue microtask
        URL: false, // Web API for URLs
        URLSearchParams: false, // Web API for URL query parameters
        WebSocket: true, // Web API for WebSocket
        window: false, // Browser window object
        XMLHttpRequest: false, // Web API for HTTP requests
      },
    },
    plugins: {
      react: pluginReact, // React plugin for ESLint
      'react-hooks': pluginReactHooks, // React Hooks plugin
      'react-native': pluginReactNative, // React Native plugin
      prettier: pluginPrettier, // Prettier plugin
      'eslint-comments': pluginEslintComments, // ESLint comments plugin
      jest: pluginJest, // Jest plugin
      import: pluginImport, // Import plugin for ESLint
      'jsx-a11y': pluginJsxA11y, // JSX accessibility plugin for ESLint
    },
    settings: {
      react: { version: 'detect' }, // Automatically detect React version
      'import/core-modules': ['typescript-eslint'],
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true, // optional, helps with type imports
          project: './tsconfig.json', // path to your tsconfig
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.d.ts'], // Allow resolving JS, JSX, TS, and TSX files
        },
      },
    },
    rules: {
      // React + Hooks recommended
      ...pluginReact.configs.recommended.rules,
      ...pluginReactHooks.configs.recommended.rules,

      // ---- React Native rules (manual port of common RN preset items)
      'react-native/no-inline-styles': 'warn', // Disallow inline styles in React Native
      'react-native/no-unused-styles': 'warn', // Disallow unused styles in React Native
      'react-native/split-platform-components': 'warn', // Enforce platform-specific components
      'react-native/no-color-literals': 'warn', // Disallow color literals in styles
      "react-native/no-raw-text": [
        "error",
        {
          "skip": ["AnimatedText"]
        }
      ],
      'react-native/no-single-element-style-arrays': 'warn', // Disallow single-element style arrays

      // ---- Your original rules
      'prettier/prettier': 'error', // Show Prettier issues as ESLint errors
      'react/react-in-jsx-scope': 'off', // Disable requirement for React import in JSX (not needed in RN)
      'no-unused-vars': 'off', // Disable base no-unused-vars (prefer TS version)
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }], // Disallow unused variables, ignore args starting with _
      '@typescript-eslint/no-explicit-any': 'warn', // Warn on use of `any` type in TypeScript
      'no-console': ['warn', { allow: ['warn', 'error'] }], // Warn on console usage except for warn and error
      '@typescript-eslint/no-require-imports': [
        'error',
        { allow: ['.*\\.png$', '.*\\.jpg$', '.*\\.jpeg$', '.*\\.gif$'] },
      ],
      'react/self-closing-comp': [
        'error',
        {
          component: true,
          html: true, // Enforce self-closing tags for components and HTML
        },
      ],

      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'], // Group imports by type
          'newlines-between': 'always', // Require newlines between import groups
          alphabetize: { order: 'asc', caseInsensitive: true }, // Alphabetize imports within groups
        },
      ], // Enforce consistent import ordering
      'import/no-unresolved': 'error', // Ensure imports resolve correctly
      'import/no-extraneous-dependencies': [
        'error',
        { devDependencies: true }, // Prevent importing devDependencies in production code
      ], // Disallow extraneous dependencies
      'jsx-a11y/accessible-emoji': 'warn', // Ensure emojis are accessible
      'jsx-a11y/alt-text': 'warn', // Require alt text for image elements
      'jsx-a11y/anchor-has-content': 'warn', // Ensure anchor elements have content
      'jsx-a11y/aria-props': 'warn', // Validate ARIA props
      'jsx-a11y/aria-unsupported-elements': 'warn', // Prevent ARIA on elements that don’t support it
      'jsx-a11y/control-has-associated-label': 'warn', // Ensure interactive controls have labels
      'jsx-a11y/label-has-associated-control': 'warn', // Ensure labels are associated with controls
      'jsx-a11y/no-noninteractive-element-interactions': 'warn', // Prevent interactions on non-interactive elements
      'jsx-a11y/no-static-element-interactions': 'warn', // Prevent interactions on static elements without roles

      // ---- General rules from @react-native
      'no-cond-assign': ['warn'], // Disallow assignment in conditional expressions
      'no-const-assign': ['error'], // Disallow assignment to const-declared variables
      'no-constant-condition': ['off'], // Disallow use of constant expressions in conditions
      'no-control-regex': ['warn'], // Disallow control characters in regular expressions
      'no-debugger': ['warn'], // Disallow use of debugger
      'no-dupe-class-members': ['error'], // Disallow duplicate names in class members
      'no-dupe-keys': ['error'], // Disallow duplicate keys when creating object literals
      'no-empty': ['off'], // Disallow empty statements
      'no-ex-assign': ['warn'], // Disallow assigning to the exception in a catch block
      'no-extra-boolean-cast': ['warn'], // Disallow double-negation boolean casts in a boolean context
      'no-func-assign': ['warn'], // Disallow overwriting functions written as function declarations
      'no-inner-declarations': ['off'], // Disallow function or variable declarations in nested blocks
      'no-invalid-regexp': ['warn'], // Disallow invalid regular expression strings in the RegExp constructor
      'no-negated-in-lhs': ['warn'], // Disallow negation of the left operand of an in expression
      'no-obj-calls': ['warn'], // Disallow the use of object properties of the global object as functions
      'no-regex-spaces': ['warn'], // Disallow multiple spaces in a regular expression literal
      'no-sparse-arrays': ['warn'], // Disallow sparse arrays
      'no-unreachable': ['error'], // Disallow unreachable statements after return, throw, continue, or break
      'use-isnan': ['warn'], // Disallow comparisons with the value NaN
      'valid-jsdoc': ['off'], // Ensure JSDoc comments are valid
      'valid-typeof': ['warn'], // Ensure that the results of typeof are compared against a valid string

      // ---- Best Practices from @react-native
      'block-scoped-var': ['off'], // Treat var statements as if they were block scoped
      complexity: ['off'], // Specify the maximum cyclomatic complexity allowed in a program
      'consistent-return': ['off'], // Require return statements to either always or never specify values
      'default-case': ['off'], // Require default case in switch statements
      'dot-notation': ['warn'], // Encourage use of dot notation whenever possible
      eqeqeq: ['warn', 'allow-null'], // Require the use of === and !==
      'guard-for-in': ['off'], // Make sure for-in loops have an if statement
      'no-alert': ['warn'], // Disallow the use of alert, confirm, and prompt
      'no-caller': ['warn'], // Disallow use of arguments.caller or arguments.callee
      'no-div-regex': ['warn'], // Disallow division operators explicitly at beginning of regular expression
      'no-else-return': ['off'], // Disallow else after a return in an if
      'no-eq-null': ['off'], // Disallow comparisons to null without a type-checking operator
      'no-eval': ['error'], // Disallow use of eval()
      'no-extend-native': ['warn'], // Disallow adding to native types
      'no-extra-bind': ['warn'], // Disallow unnecessary function binding
      'no-fallthrough': ['warn'], // Disallow fallthrough of case statements
      'no-implied-eval': ['warn'], // Disallow use of eval()-like methods
      'no-labels': ['warn'], // Disallow use of labeled statements
      'no-iterator': ['warn'], // Disallow usage of __iterator__ property
      'no-lone-blocks': ['warn'], // Disallow unnecessary nested blocks
      'no-loop-func': ['off'], // Disallow creation of functions within loops
      'no-multi-str': ['off'], // Disallow use of multiline strings
      'no-native-reassign': ['off'], // Disallow reassignments of native objects
      'no-new': ['warn'], // Disallow use of new operator when not part of an assignment or comparison
      'no-new-func': ['error'], // Disallow use of new operator for Function object
      'no-new-wrappers': ['warn'], // Disallow creating new instances of String, Number, and Boolean
      'no-octal': ['warn'], // Disallow use of octal literals
      'no-octal-escape': ['warn'], // Disallow use of octal escape sequences in string literals
      'no-proto': ['warn'], // Disallow usage of __proto__ property
      'no-redeclare': ['off'], // Disallow declaring the same variable more than once
      'no-return-assign': ['warn'], // Disallow use of assignment in return statement
      'no-script-url': ['warn'], // Disallow use of javascript: URLs
      'no-self-compare': ['warn'], // Disallow comparisons where both sides are exactly the same
      'no-sequences': ['warn'], // Disallow use of comma operator
      'no-unused-expressions': ['off'], // Disallow usage of expressions in statement position
      'no-useless-escape': ['warn'], // Disallow escapes that don't have any effect in literals
      'no-void': ['warn'], // Disallow use of void operator
      'no-warning-comments': ['off'], // Disallow usage of configurable warning terms in comments (e.g., TODO, FIXME)
      'no-with': ['warn'], // Disallow use of the with statement
      radix: ['warn'], // Require use of the second argument for parseInt()
      yoda: ['warn'], // Require or disallow Yoda conditions

      // ---- Variables from @react-native
      'no-catch-shadow': ['warn'], // Disallow the catch clause parameter name being the same as a variable in the outer scope
      'no-delete-var': ['warn'], // Disallow deletion of variables
      'no-global-assign': ['error'], // Disallow assignments to native objects or read-only global variables
      'no-label-var': ['warn'], // Disallow labels that share a name with a variable
      'no-shadow': ['warn'], // Disallow declaration of variables already declared in the outer scope
      'no-shadow-restricted-names': ['warn'], // Disallow shadowing of names such as arguments
      'no-undef': ['error'], // Disallow use of undeclared variables unless mentioned in a /*global */ block
      'no-undefined': ['off'], // Disallow use of undefined variable
      'no-undef-init': ['warn'], // Disallow use of undefined when initializing variables
      'no-use-before-define': ['off'], // Disallow use of variables before they are defined

      // ---- Node.js from @react-native
      'handle-callback-err': ['warn'], // Enforce error handling in callbacks
      'no-mixed-requires': ['warn'], // Disallow mixing regular variable and require declarations
      'no-new-require': ['warn'], // Disallow use of new operator with the require function
      'no-path-concat': ['warn'], // Disallow string concatenation with __dirname and __filename
      'no-process-exit': ['off'], // Disallow process.exit()
      'no-restricted-modules': ['warn'], // Restrict usage of specified node modules
      'no-sync': ['off'], // Disallow use of synchronous methods

      // ---- ESLint Comments Plugin from @react-native
      'eslint-comments/no-aggregating-enable': ['warn'], // Disallow eslint-enable comments for multiple eslint-disable comments
      'eslint-comments/no-unlimited-disable': ['warn'], // Disallow eslint-disable comments without rule names
      'eslint-comments/no-unused-disable': ['warn'], // Disallow disables that don't cover any errors
      'eslint-comments/no-unused-enable': ['warn'], // Disallow enables that don't enable anything or enable rules that weren't disabled

      // ---- Stylistic Issues from @react-native
      camelcase: ['off'], // Require camel case names
      'consistent-this': ['warn'], // Enforce consistent naming when capturing the current execution context
      'func-names': ['off'], // Require function expressions to have a name
      'func-style': ['off'], // Enforce use of function declarations or expressions
      'new-cap': ['off'], // Require a capital letter for constructors
      'no-nested-ternary': ['off'], // Disallow nested ternary expressions
      'no-array-constructor': ['warn'], // Disallow use of the Array constructor
      'no-empty-character-class': ['warn'], // Disallow the use of empty character classes in regular expressions
      'no-lonely-if': ['off'], // Disallow if as the only statement in an else block
      'no-new-object': ['warn'], // Disallow use of the Object constructor
      'no-ternary': ['off'], // Disallow the use of ternary operators
      'no-underscore-dangle': ['off'], // Disallow dangling underscores in identifiers
      'sort-vars': ['off'], // Sort variables within the same declaration block
      'max-nested-callbacks': ['off'], // Specify the maximum depth callbacks can be nested
      'one-var': ['off'], // Allow just one var statement per function

      // ---- Legacy from @react-native
      'max-depth': ['off'], // Specify the maximum depth that blocks can be nested
      'max-params': ['off'], // Limit the number of parameters that can be used in the function declaration
      'max-statements': ['off'], // Specify the maximum number of statements allowed in a function
      'no-bitwise': ['warn'], // Disallow use of bitwise operators
      'no-plusplus': ['off'], // Disallow use of unary operators, ++ and --

      // ---- React Plugin from @react-native
      'react/display-name': ['off'], // Enforce displayName property on React components
      'react/jsx-boolean-value': ['off'], // Enforce boolean attributes notation in JSX
      'react/jsx-no-comment-textnodes': ['error'], // Disallow comments from being inserted as text nodes in JSX
      'react/jsx-no-duplicate-props': ['error'], // Disallow duplicate props in JSX
      'react/jsx-no-undef': ['error'], // Disallow undeclared variables in JSX
      'react/jsx-sort-props': ['off'], // Enforce props alphabetical sorting in JSX
      'react/jsx-uses-react': ['warn'], // Prevent React from being incorrectly marked as unused
      'react/jsx-uses-vars': ['warn'], // Prevent variables used in JSX from being incorrectly marked as unused
      'react/no-did-mount-set-state': ['warn'], // Disallow setState in componentDidMount
      'react/no-did-update-set-state': ['warn'], // Disallow setState in componentDidUpdate
      'react/no-multi-comp': ['off'], // Disallow multiple component definitions in a single file
      'react/no-string-refs': ['error'], // Disallow string references in React components
      'react/no-unknown-property': ['off'], // Disallow unknown properties in JSX
      'react/no-unstable-nested-components': ['warn'], // Disallow unstable nested components
      'react/wrap-multilines': ['off'], // Enforce wrapping of multiline JSX expressions

      // ---- Jest Plugin from @react-native
      'jest/no-disabled-tests': ['warn'], // Disallow disabled tests
      'jest/no-focused-tests': ['warn'], // Disallow focused tests (e.g., `it.only`)
      'jest/no-identical-title': ['warn'], // Disallow identical test titles
      'jest/valid-expect': ['warn'], // Enforce valid expect() usage in tests
    },
  },

  // ---- JS-specific overrides with Flow support
  {
    files: ['**/*.js'],
    languageOptions: {
      parser: babelParser, // Use Babel parser for Flow support
    },
    plugins: {
      'ft-flow': pluginFtFlow, // Flow type checking plugin
    },
    rules: {
      'ft-flow/define-flow-type': ['warn'], // Require Flow type definitions
      'ft-flow/use-flow-type': ['warn'], // Enforce use of Flow types
    },
  },

  // ---- JSX-specific overrides
  {
    files: ['**/*.jsx'],
    languageOptions: {
      parser: babelParser, // Use Babel parser for JSX files
    },
  },

  // ---- TS/TSX-specific overrides
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': tseslint.plugin, // TypeScript ESLint plugin
    },
    rules: {
      '@typescript-eslint/no-shadow': ['warn'], // Disallow shadowing variables in TypeScript
      'no-shadow': 'off', // Disable base no-shadow (prefer TS version)
      'no-undef': 'off', // Disable no-undef for TypeScript files
    },
  },

  // ---- Test files configuration
  {
    files: ['**/*.{spec,test}.{js,ts,tsx}', '**/__{mocks,tests}__/**/*.{js,ts,tsx}'],
    languageOptions: {
      globals: {
        jest: 'readonly', // Jest global environment
      },
    },
    rules: {
      'react-native/no-inline-styles': 'off', // Allow inline styles in test files
    },
  },

  // ---- JSON files linted + formatted by Prettier
  {
    files: ['**/*.json'],
    languageOptions: { parser: jsoncParser }, // JSON parser
    plugins: { prettier: pluginPrettier }, // Prettier plugin for JSON
    rules: {
      'prettier/prettier': 'error', // Show Prettier issues as ESLint errors for JSON
    },
  },

  // ---- Allow CommonJS in config files (metro, babel, etc.)
  {
    files: [
      'metro.config.{js,cjs,mjs}',
      'babel.config.{js,cjs,mjs}',
      'jest.config.{js,cjs,mjs}',
      '*.config.{js,cjs,mjs}',
    ],
    languageOptions: {
      globals: {
        module: 'readonly', // Node.js module global
        require: 'readonly', // Node.js require function
        __dirname: 'readonly', // Node.js directory path
      },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off', // Allow require() in config files
      '@typescript-eslint/no-var-requires': 'off', // Allow var require in config files
      'no-undef': 'off', // Don't flag Node globals as undefined
    },
  },
);
