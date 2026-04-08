__rmAmd = (function(__loader, __globals) {
    if (typeof globalThis === "undefined") {
        var _global = (function() {
            if (typeof self !== "undefined") return self;
            if (typeof window !== "undefined") return window;
            if (typeof global !== "undefined") return global;
            if (typeof this !== "undefined") return this;
        })();
        _global.globalThis = _global;
    }

    if (!Array.from) {
        Array.from = function(arrayLike) {
            return Array.prototype.slice.call(arrayLike, 0);
        };
    }
    if (!Array.of) {
        Array.of = function() {
            return Array.prototype.slice.call(arguments, 0);
        };
    }
    if (!Array.prototype.fill) {
        Array.prototype.fill = function(v, start, end) {
            var l = this.length;
            if (typeof start !== "number") start = 0;
            if (typeof end !== "number") end = this.length;
            if (start < 0) start = l + start;
            if (end < 0) end = l + end;
            for (var i = start; i < end; i++) {
                this[i] = v;
            }
            return this;
        };
    }
    if (!Array.prototype.find) {
        Array.prototype.find = function(fn, thisObj) {
            if (this === null || this === undefined) {
                throw new TypeError("Array.prototype.find: must not be called on null or undefined");
            }
            if (typeof fn !== "function") {
                throw new TypeError("Array.prototype.find: first argument must be a function");
            }

            var len = this.length || 0,
                v;
            for (var i = 0; i < len; i++) {
                v = this[i];
                if (fn.call(thisObj, v, i, this)) {
                    return v;
                }
            }
        };
    }
    if (!Array.prototype.findIndex) {
        Array.prototype.findIndex = function(fn, thisObj) {
            if (this === null || this === undefined) {
                throw new TypeError("Array.prototype.find: must not be called on null or undefined");
            }
            if (typeof fn !== "function") {
                throw new TypeError("Array.prototype.find: first argument must be a function");
            }

            var len = this.length || 0,
                v;
            for (var i = 0; i < len; i++) {
                v = this[i];
                if (fn.call(thisObj, v, i, this)) {
                    return i;
                }
            }
            return -1;
        };
    }
    if (!Array.prototype.flat) {
        Array.prototype.flat = function(depth) {
            if (typeof depth === "undefined") depth = 1;
            var len = this.length;
            var result = [],
                v;
            for (var i = 0; i < len; i++) {
                if (!hasOwnProperty(this, i)) continue;
                v = this[i];
                if (Array.isArray(v) && depth) result = result.concat(v.flat(depth - 1));
                else result.push(v);
            }

            return result;
        };
    }
    if (!Array.prototype.flatMap) {
        Array.prototype.flatMap = function(fn, thisObj) {
            return Array.prototype.map.call(this, fn, thisObj).flat();
        };
    }
    if (!Array.prototype.includes) {
        Array.prototype.includes = function(valueToFind, fromIndex) {
            if (typeof fromIndex === undefined) fromIndex = 0;
            return Array.prototype.indexOf.call(this, valueToFind, fromIndex) >= 0;
        };
    }
    /*
    REQUIRES ITERATOR:
    - Array.prototype.keys
    - Array.prototype.values
    - Array.prototype.entries

    */

    function hasOwnProperty(obj, prop) {
        return Object.prototype.hasOwnProperty.call(obj, prop);
    }

    if (!Object.assign) {
        Object.assign = function(target) {
            if (!target) throw new TypeError("Target cannot be null");

            var source;
            for (var i = 1; i < arguments.length; i++) {
                source = arguments[i];

                for (var key in source) {
                    if (hasOwnProperty(source, key)) {
                        target[key] = source[key];
                    }
                }
            }

            return target;
        };
    }

    if (!Object.entries) {
        Object.entries = function(obj) {
            var oProps = Object.keys(obj),
                j = oProps.length,
                resArr = new Array(j);
            while (j--) {
                resArr[j] = [oProps[j], obj[oProps[j]]];
            }

            return resArr;
        };
    }

    if (!Object.is) {
        Object.is = function(a, b) {
            if (a === b) {
                return a !== 0 || 1 / a === 1 / b;
            } else {
                return a !== a && b !== b;
            }
        };
    }

    if (!Object.values) {
        Object.values = function(obj) {
            if (typeof obj !== "object") obj = Array.from(obj);
            var oProps = Object.keys(obj),
                j = oProps.length,
                resArr = [];
            while (j--) {
                resArr.unshift(obj[oProps[j]]);
            }

            return resArr;
        };
    }

    if (!Number.isNaN) {
        Number.isNaN = function(v) {
            return typeof v === "number" && v !== v;
        };
    }

    if (!Number.parseFloat) Number.parseFloat = globalThis.parseFloat;
    if (!Number.parseInt) Number.parseInt = globalThis.parseInt;

    if (!Number.isFinite) {
        Number.isFinite = function(v) {
            return typeof v === "number" && globalThis.isFinite(v);
        };
    }

    if (!Number.isInteger) {
        Number.isInteger = function(v) {
            return Number.isFinite(v) && Math.floor(v) === v;
        };
    }

    if (!globalThis.Promise) {
        globalThis.Promise = PolyfillPromise();
    }

    function PolyfillPromise() {
        var IDENTITY = "Identity",
            THROWER = "Thrower",
            STATE_PENDING = "pending",
            STATE_FULFILLED = "fulfilled",
            STATE_REJECTED = "rejected",
            undef = (function() {})();

        if (!Array.isArray) {
            Array.isArray = function(arr) {
                return Object.prototype.toString.call(arr) === "[object Array]";
            };
        }

        function makeIterator(arr) {
            var i = 0;

            try {
                if (!Array.isArray(arr) && typeof arr.length !== "number") throw new TypeError("Not an Iterable");
            } catch (err) {
                throw new TypeError("Not an Iterable");
            }

            return {
                next: function() {
                    if (i >= arr.length) return {
                        done: true
                    };
                    else return {
                        done: false,
                        value: arr[i++]
                    };
                },
            };
        }

        var enqueueJob = (function() {
            var queue = [],
                timer;

            function runQueue() {
                timer = undef;

                var item;
                while ((item = queue.shift())) {
                    //jshint ignore:line
                    item.func.apply(undef, item.args);
                }
            }

            return function(f, args) {
                queue.push({
                    func: f,
                    args: args
                });
                if (!timer) {
                    timer = setTimeout(runQueue, 0);
                }
            };
        })();

        function promiseReactionJob(reaction, argument) {
            var promiseCapability = reaction.capabilities,
                handler = reaction.handler,
                handlerResult,
                throws = false;

            if (handler === IDENTITY) {
                handlerResult = argument;
            } else if (handler === THROWER) {
                handlerResult = argument;
                throws = true;
            } else {
                try {
                    handlerResult = handler(argument);
                } catch (err) {
                    throws = true;
                    handlerResult = err;
                }
            }

            if (throws) {
                promiseCapability.reject(handlerResult);
            } else {
                promiseCapability.resolve(handlerResult);
            }
        }

        function promiseResolveThenableJob(promiseToResolve, thenable, then) {
            var resolvingFunctions = createResolvingFunctions(promiseToResolve);

            try {
                then.call(thenable, resolvingFunctions.resolve, resolvingFunctions.reject);
            } catch (err) {
                resolvingFunctions.reject(err);
            }
        }

        function triggerPromiseReactions(reactions, argument) {
            for (var i = 0; i < reactions.length; i++) {
                enqueueJob(promiseReactionJob, [reactions[i], argument]);
            }
        }

        function rejectPromise(promise, reason) {
            if (promise["[[PromiseState]]"] !== STATE_PENDING) return;

            var reactions = promise["[[PromiseRejectReactions]]"];
            promise["[[PromiseResult]]"] = reason;
            promise["[[PromiseFulfillReactions]]"] = undef;
            promise["[[PromiseRejectReactions]]"] = undef;
            promise["[[PromiseState]]"] = STATE_REJECTED;

            if (!reactions.length) {
                promise["[[PromiseRejectUnhandled]]"] = true;
                enqueueJob(function() {
                    if (promise["[[PromiseRejectUnhandled]]"]) {
                        if (reason.stack) {
                            // eslint-disable-next-line no-console
                            console.error("(Unhandled in Promise) " + reason.stack);
                        } else {
                            console.error("(Unhandled in Promise) " + reason.toString());
                        }
                    }
                });
            }

            return triggerPromiseReactions(reactions, reason);
        }

        function fulfillPromise(promise, value) {
            if (promise["[[PromiseState]]"] !== STATE_PENDING) return;

            var reactions = promise["[[PromiseFulfillReactions]]"];
            promise["[[PromiseResult]]"] = value;
            promise["[[PromiseFulfillReactions]]"] = undef;
            promise["[[PromiseRejectReactions]]"] = undef;
            promise["[[PromiseState]]"] = STATE_FULFILLED;

            return triggerPromiseReactions(reactions, value);
        }

        function createResolvingFunctions(promise) {
            var alreadyResolved = false;

            var resolve = function(resolution) {
                if (typeof promise !== "object") throw new TypeError(); // TODO: error message

                if (alreadyResolved) return;

                alreadyResolved = true;

                if (resolution === promise)
                    return rejectPromise(promise, new TypeError("Promise resolution cannot be itself."));

                if ((typeof resolution !== "object" || resolution === null) && typeof resolution !== "function")
                    return fulfillPromise(promise, resolution);

                try {
                    var then = resolution.then;
                    if (typeof then !== "function") return fulfillPromise(promise, resolution);

                    enqueueJob(promiseResolveThenableJob, [promise, resolution, then]);
                } catch (err) {
                    return rejectPromise(promise, err);
                }
            };
            var reject = function(reason) {
                if (typeof promise !== "object") throw new TypeError(); // TODO: error message

                if (alreadyResolved) return;

                alreadyResolved = true;

                return rejectPromise(promise, reason);
            };

            return {
                resolve: resolve,
                reject: reject
            };
        }

        function newPromiseCapability(C) {
            var resolve,
                reject,
                promise = new C(function(res, rej) {
                    if (typeof resolve !== "undefined" || typeof reject !== "undefined") throw new TypeError(); // TODO: error message

                    resolve = res;
                    reject = rej;
                });

            if (typeof resolve !== "function" || typeof reject !== "function") throw new TypeError(); // TODO: error message

            return {
                promise: promise,
                resolve: resolve,
                reject: reject,
            };
        }

        function isPromise(p) {
            return typeof p === "object" && p["[[PromiseState]]"];
        }

        function PromiseReaction(capabilities, handler) {
            this.capabilities = capabilities;
            this.handler = handler;
        }

        function Promise(executor) {
            if (!(this instanceof Promise)) throw new TypeError("Must call with new");
            if (typeof this["[[PromiseState]]"] !== "undefined")
                throw new TypeError("this is an already constructed Promise");
            if (typeof executor !== "function") throw new TypeError("executor must be a function");

            this["[[PromiseState]]"] = STATE_PENDING;
            this["[[PromiseFulfillReactions]]"] = [];
            this["[[PromiseRejectReactions]]"] = [];
            this["[[PromiseResult]]"] = undef;

            var resolvingFunctions = createResolvingFunctions(this);

            try {
                executor(resolvingFunctions.resolve, resolvingFunctions.reject);
            } catch (err) {
                resolvingFunctions.reject(err);
            }

            return this;
        }

        Promise.prototype.then = function(onFulfilled, onRejected) {
            if (!isPromise(this)) throw new TypeError("this must be a promise");

            var promise = this,
                C = this.constructor || Promise,
                resultCapability = newPromiseCapability(C);

            if (typeof onFulfilled !== "function") onFulfilled = IDENTITY;
            if (typeof onRejected !== "function") onRejected = THROWER;

            var fulfillReaction = new PromiseReaction(resultCapability, onFulfilled),
                rejectReaction = new PromiseReaction(resultCapability, onRejected);

            if (promise["[[PromiseState]]"] === STATE_PENDING) {
                promise["[[PromiseFulfillReactions]]"].push(fulfillReaction);
                promise["[[PromiseRejectReactions]]"].push(rejectReaction);
            } else if (promise["[[PromiseState]]"] === STATE_FULFILLED) {
                enqueueJob(promiseReactionJob, [fulfillReaction, promise["[[PromiseResult]]"]]);
            } else if (promise["[[PromiseState]]"] === STATE_REJECTED) {
                promise["[[PromiseRejectUnhandled]]"] = false;
                enqueueJob(promiseReactionJob, [rejectReaction, promise["[[PromiseResult]]"]]);
            }

            return resultCapability.promise;
        };

        Promise.prototype["catch"] = function(onRejected) {
            return this.then(undef, onRejected);
        };

        function reject(r) {
            var C = this;
            if (typeof C !== "function") throw TypeError(); // TODO: error message

            var promiseCapability = newPromiseCapability(C);
            promiseCapability.reject(r);

            return promiseCapability.promise;
        }

        function resolve(x) {
            var C = this;

            if (isPromise(x) && x.constructor === C) {
                return x;
            }

            if (typeof C !== "function") throw TypeError(); // TODO: error message

            var promiseCapability = newPromiseCapability(C);
            promiseCapability.resolve(x);

            return promiseCapability.promise;
        }

        function promiseAllResolveElement(index, values, capabilities, remainingElements) {
            var alreadyCalled = false;

            return function(x) {
                if (alreadyCalled) return;
                alreadyCalled = true;

                values[index] = x;
                remainingElements.value -= 1;
                if (remainingElements.value === 0) {
                    capabilities.resolve(values);
                }
            };
        }

        function performPromiseAll(iteratorRecord, constructor, resultCapability) {
            var values = [],
                remainingElementsCount = {
                    value: 1
                },
                index = 0;

            // eslint-disable-next-line no-constant-condition
            while (true) {
                var next;
                try {
                    next = iteratorRecord.iterator.next();
                } catch (err) {
                    iteratorRecord.done = true;
                    throw err;
                }

                if (next.done) {
                    iteratorRecord.done = true;
                    remainingElementsCount.value -= 1;
                    if (remainingElementsCount.value === 0) {
                        resultCapability.resolve(values);
                    }
                    return resultCapability.promise;
                }

                values.push(undef);

                var nextPromise = constructor.resolve(next.value);
                var resolveElement = promiseAllResolveElement(index, values, resultCapability, remainingElementsCount);

                remainingElementsCount.value += 1;
                nextPromise.then(resolveElement, resultCapability.reject);
                index += 1;
            }
        }

        function all(iterable) {
            var C = this;
            if (typeof C !== "function") throw TypeError(); // TODO: error message

            var promiseCapability = newPromiseCapability(C);

            var iterator;
            try {
                iterator = makeIterator(iterable);
            } catch (err) {
                promiseCapability.reject(err);
                return promiseCapability.promise;
            }

            var iteratorRecord = {
                iterator: iterator,
                done: false
            };
            try {
                return performPromiseAll(iteratorRecord, C, promiseCapability);
            } catch (err) {
                promiseCapability.reject(err);
                return promiseCapability.promise;
            }
        }

        function performPromiseRace(iteratorRecord, promiseCapability, C) {
            // eslint-disable-next-line no-constant-condition
            while (true) {
                var next;
                try {
                    next = iteratorRecord.iterator.next();
                } catch (err) {
                    iteratorRecord.done = true;
                    throw err;
                }

                if (next.done) {
                    iteratorRecord.done = true;
                    return promiseCapability.promise;
                }

                var nextPromise = C.resolve(next.value);
                nextPromise.then(promiseCapability.resolve, promiseCapability.reject);
            }
        }

        function race(iterable) {
            var C = this;
            if (typeof C !== "function") throw TypeError(); // TODO: error message

            var promiseCapability = newPromiseCapability(C);

            var iterator;
            try {
                iterator = makeIterator(iterable);
            } catch (err) {
                promiseCapability.reject(err);
                return promiseCapability.promise;
            }

            var iteratorRecord = {
                iterator: iterator,
                done: false
            };
            try {
                return performPromiseRace(iteratorRecord, promiseCapability, C);
            } catch (err) {
                promiseCapability.reject(err);
                return promiseCapability.promise;
            }
        }

        if (Object.defineProperties) {
            Object.defineProperties(Promise, {
                resolve: {
                    value: resolve,
                    writable: true
                },
                reject: {
                    value: reject,
                    writable: true
                },
                all: {
                    value: all,
                    writable: true
                },
                race: {
                    value: race,
                    writable: true
                },
            });
        } else {
            Promise.resolve = resolve;
            Promise.reject = reject;
            Promise.all = all;
            Promise.race = race;
        }

        return Promise;
    }

    if (!String.prototype.trimEnd) {
        String.prototype.trimEnd = function() {
            return this.replace(/\s+$/, "");
        };
    }

    if (!String.prototype.trimStart) {
        String.prototype.trimStart = function() {
            return this.replace(/^\s+/g, "");
        };
    }

    if (!String.prototype.endsWith) {
        String.prototype.endsWith = function(search, this_len) {
            if (this_len === undefined || this_len > this.length) {
                this_len = this.length;
            }

            return this.substring(this_len - search.length, this_len) === search;
        };
    }

    if (!String.prototype.includes) {
        String.prototype.includes = function(search, start) {
            if (typeof start !== "number") {
                start = 0;
            }
            if (start + search.length > this.length) {
                return false;
            } else {
                return this.indexOf(search, start) !== -1;
            }
        };
    }

    if (!String.prototype.repeat) {
        String.prototype.repeat = function(count) {
            if (this == null) {
                throw new TypeError("can't convert " + this + " to object");
            }
            var str = "" + this,
                ostr = "" + this;
            count = +count;
            if (count < 0) {
                throw new RangeError("repet count must be non-negative");
            }
            if (count == Infinity) {
                throw new RangeError("repet count must be less than infinity");
            }
            count |= 0;

            if (str.length == 0 || count == 0) {
                return "";
            }
            if (str.length * count >= 1 << 28) {
                throw new RangeError("repeat count must be not overflow maximum string size");
            }

            for (var i = 0; i < count - 1; i++) {
                str += ostr;
            }

            return str;
        };
    }

    if (!String.prototype.padEnd) {
        String.prototype.padEnd = function(strLen, padStr) {
            strLen = strLen >> 0;
            padStr = String(typeof padStr !== "undefined" ? padStr : " ");
            if (this.length > strLen) {
                return String(this);
            } else {
                strLen = strLen - this.length;
                if (strLen > padStr.length) {
                    padStr += padStr.repeat(strLen / padStr.length);
                }
                return String(this) + padStr.slice(0, strLen);
            }
        };
    }

    if (!String.prototype.padStart) {
        String.prototype.padStart = function(strLen, padStr) {
            strLen = strLen >> 0;
            padStr = String(typeof padStr !== "undefined" ? padStr : " ");
            if (this.length >= strLen) {
                return String(this);
            } else {
                strLen = strLen - this.length;
                if (strLen > padStr.length) {
                    padStr += padStr.repeat(strLen / padStr.length);
                }
                return padStr.slice(0, strLen) + String(this);
            }
        };
    }

    if (!String.prototype.startsWith) {
        String.prototype.startsWith = function(searchStr, startPos) {
            startPos = !startPos || startPos < 0 ? 0 : +startPos;
            return this.substring(startPos, searchStr.length) === searchStr;
        };
    }

    if (!Map.prototype.keys) {
        Map.prototype.keys = function() {
            var keys = [];
            this.forEach(function(value, key) {
                keys.push(key);
            });
            return keys;
        };
    }

    /*eslint-env browser*/
    /*globals __loader:true */
    var define, require, defineAmd;
    (function() {
        var map = {};

        function arrayMap(arr, cb) {
            if (Array.prototype.map) return arr.map(cb);

            var newArr = [];
            if (typeof cb !== "function") throw new TypeError();

            for (var i = 0; i < arr.length; i++) {
                newArr.push(cb.call(null, arr[i], i, arr));
            }
            return newArr;
        }

        function inArray(arr, e) {
            for (var i = 0; i < arr.length; i += 1) {
                if (arr[i] === e) return i;
            }
            return -1;
        }

        function resolvePath(current, path) {
            if (!/^\.\.?\//.test(path)) return path; // Not a relative path

            var currentParts = current.split("/"),
                parts = currentParts.slice(0, currentParts.length - 1).concat(path.split("/")),
                stack = [];

            for (var i = 0; i < parts.length; i += 1) {
                if (parts[i] === ".") {
                    // Do nothing
                } else if (parts[i] === "..") {
                    stack.pop();
                } else {
                    stack.push(parts[i]);
                }
            }
            return stack.join("/");
        }

        function cjsRequire(current) {
            return function(id) {
                return loadMod(id, current);
            };
        }

        function amdRequire(current) {
            return function(id) {
                return loadMod(id, current).default;
            };
        }

        function loadDeps(deps, current) {
            return arrayMap(deps, function(m) {
                if (m === "requireAmd") {
                    return amdRequire(current);
                } else if (m === "require") {
                    return cjsRequire(current);
                } else if (m === "exports") {
                    return map[current].module.exports;
                } else if (m === "module") {
                    return map[current].module;
                }
                return loadMod(m, current);
            });
        }

        function loadMod(id, curr, depth) {
            if (curr) id = resolvePath(curr, id);
            if (!depth) depth = [];

            var modInfo = map[id];
            if (!modInfo && map[id + ".js"]) {
                id = id + ".js";
                modInfo = map[id];
            }
            if (!modInfo && map[id + ".json"]) {
                id = id + ".json";
                modInfo = map[id];
            }

            if (!modInfo || !modInfo.factory) {
                throw "Error loading mod '" + id + "' from '" + curr + "'.";
            }
            if (inArray(depth, id) !== -1) {
                throw "No circular dependancies. '" + id + "' from '" + curr + "'";
            }
            depth.push(id);

            // if (modInfo.loading) {
            //     throw "No circular dependancies. '" + id + "' from '" + curr + "'";
            // }
            if (!modInfo.loaded && !modInfo.loading) {
                modInfo.module.exports = {};
                var deps = modInfo.deps && loadDeps(modInfo.deps, id, depth);
                modInfo.loading = true;
                modInfo.module.exports = modInfo.factory.apply(null, deps) || modInfo.module.exports;
                modInfo.loaded = true;
                modInfo.loading = false;
            }

            return modInfo.module.exports;
        }

        define = function(id, dependencies, factory) {
            if (typeof id !== "string") throw new Error("Modules must be names with a string.");

            if (Object.prototype.toString.call(dependencies) !== "[object Array]") {
                factory = dependencies;
                dependencies = ["require", "exports", "module"];
            }

            map[id] = {
                id: id,
                deps: dependencies,
                factory: factory,
            };
            map[id].module = {
                id: id,
                exports: map[id].exports,
            };
        };
        defineAmd = function(id, dependancies, factory) {
            var mod;

            define(id, dependancies, function() {
                var args = Array.prototype.slice.apply(arguments);
                var ret = factory.apply(
                    this,
                    args.map(function(v) {
                        return v.default || v;
                    })
                );
                return {
                    default: ret || mod.module.exports,
                };
            });

            mod = map[id];
            mod.deps = mod.deps.map(function(d) {
                if (d === "require") return "requireAmd";
                return d;
            });
        };
        define.amd = {};
        require = function(dependencies, factory) {
            if (typeof dependencies === "string") {
                // Return single module
                return loadMod(dependencies);
            } else {
                if (Object.prototype.toString.call(dependencies) !== "[object Array]") {
                    factory = dependencies;
                    dependencies = [];
                }
                dependencies = loadDeps(dependencies);
                if (typeof factory === "function") {
                    factory.apply(null, dependencies);
                }
            }
        };
    })();
    __loader = __loader || {};
    __loader.define = define;
    __loader.defineAmd = defineAmd;
    __loader.require = require;

    var define = __loader.define,
        defineAmd = __loader.defineAmd,
        require = __loader.require;
    define("jquery", function() {
        return {
            default: jQuery
        };
    });
    define("createjs", function() {
        return {
            default: createjs
        };
    });
    define("jspdf", function() {
        return {
            default: jsPDF
        };
    });

    define("@rmlibrary/formatting/src/text-formatting-en.js", function(require, exports, module) {
        /**
         * Make a common interface. Each language should have a class that implements the interface. For registering a new language, create a new class for the language and pass it to the register function.
         */
        var TextFormatterEnglish = /** @class */ (function() {
            function TextFormatterEnglish() {}
            TextFormatterEnglish.prototype.roundNumber = function(n, decPlaces) {
                return Number(Math.round(Number(n + "e" + decPlaces)) + ("e-" + decPlaces));
            };
            /**
             * Adds trailing zeroes to a string that contains a number.
             * @param numStr Input string that needs to be formatted.
             * @param decPlaces Number of decimal places that the output should be rounded to.
             */
            TextFormatterEnglish.prototype.addTrailingZeroes = function(numStr, decPlaces) {
                for (var i = 0; i < decPlaces; ++i) {
                    numStr += "0";
                }
                return numStr;
            };
            /**
             * Parses a string and converts it to a floating-point number (passed through parseFloat()).
             * @param str String containing a number.
             * @returns Floating-point number.
             */
            TextFormatterEnglish.prototype.parseNumber = function(str) {
                var sanitizedInput = str.replace(/[^-\.0-9]+/g, "");
                return parseFloat(sanitizedInput);
            };
            /**
             * Formats the number provided as an input based on the provided options.
             * @param n Number to be formatted.
             * @param options Formatting options. Valid options are as follows:
             * - type: (optional) Valid values are "number" | "currency" | "percentage".
             * - lang: (optional) Language code. Default languages are English ("en") and French ("fr").
             * - decPlaces: (optional) Number of decimal places the output should be rounded to.
             * - currencySymbol: (optional) The currency symbol to be used in the output.
             */
            TextFormatterEnglish.prototype.format = function(n, options) {
                var _this = this;
                // If `n` is a string, call parseNumber on it.
                if (typeof n === "string") {
                    n = this.parseNumber(n);
                }
                if (isNaN(n)) {
                    throw new Error("format() - Illegal argument: Expected a number, received " + typeof n + ".");
                }
                var _formatNumber = function(n, options) {
                    var formattedNumber = "";
                    if (typeof options.decPlaces === "undefined") {
                        var decPointIndex = n.toString().indexOf(".");
                        if (decPointIndex > -1) {
                            options.decPlaces = n.toString().length - decPointIndex - 1;
                            n = _this.roundNumber(n, options.decPlaces);
                        }
                    } else {
                        n = _this.roundNumber(n, options.decPlaces);
                    }
                    var numStr = n.toString();
                    // Keep negative sign if number is negative
                    // TODO: Financial negative number notation? e.g. (123)
                    if (n < 0) {
                        formattedNumber += "-";
                        numStr = numStr.slice(1);
                    }
                    // Get the integer part
                    var decimalIndex = numStr.indexOf(".");
                    var integerPart = decimalIndex > -1 ? numStr.slice(0, decimalIndex) : numStr;
                    var integerPartLength = integerPart.length;
                    // Add thousand separators, if needed
                    if (integerPartLength > 3) {
                        var integerPartDigits = integerPart.split("").reverse();
                        integerPart = integerPartDigits
                            .reduce(function(digits, currentDigit, currentIndex) {
                                if (currentIndex > 0 && currentIndex % 3 === 0) {
                                    digits.push(",");
                                }
                                digits.push(currentDigit);
                                return digits;
                            }, [])
                            .reverse()
                            .join("");
                    }
                    formattedNumber += integerPart;
                    // Add decimal point and the fractional part, if appropriate.
                    if (options.decPlaces) {
                        if (decimalIndex > -1) {
                            var fractionalPart = numStr.slice(decimalIndex);
                            formattedNumber += fractionalPart;
                            if (fractionalPart.slice(1).length < options.decPlaces) {
                                // Add trailing zeroes.
                                formattedNumber = _this.addTrailingZeroes(formattedNumber, options.decPlaces - fractionalPart.slice(1).length);
                            }
                        } else {
                            // Add trailing zeroes.
                            formattedNumber += ".";
                            formattedNumber = _this.addTrailingZeroes(formattedNumber, options.decPlaces);
                        }
                    }
                    return formattedNumber;
                };
                var _formatCurrency = function(n, options) {
                    var defaultCurrencySymbol = "$";
                    var formattedNumber = _formatNumber(n, options);
                    if (options.currencySymbol) {
                        formattedNumber = options.currencySymbol + formattedNumber;
                    } else {
                        formattedNumber = defaultCurrencySymbol + formattedNumber;
                    }
                    return formattedNumber;
                };
                var _formatPercentage = function(n, options) {
                    var formattedNumber = _formatNumber(n, options);
                    formattedNumber = formattedNumber + "%";
                    return formattedNumber;
                };
                var formatter = {
                    number: _formatNumber,
                    currency: _formatCurrency,
                    percentage: _formatPercentage,
                };
                var formattedNumber = "";
                if (options.type) {
                    formattedNumber = formatter[options.type](n, options);
                }
                // Default to number
                else {
                    formattedNumber = formatter["number"](n, options);
                }
                return formattedNumber;
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "number"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterEnglish.prototype.formatNumber = function(n, options) {
                if (options) {
                    options.type = "number";
                }
                return this.format(n, options || {
                    type: "number",
                    lang: "en"
                });
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "currency"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterEnglish.prototype.formatCurrency = function(n, options) {
                if (options) {
                    options.type = "currency";
                }
                return this.format(n, options || {
                    type: "currency",
                    lang: "en"
                });
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "percentage"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterEnglish.prototype.formatPercentage = function(n, options) {
                if (options) {
                    options.type = "percentage";
                }
                return this.format(n, options || {
                    type: "percentage",
                    lang: "en"
                });
            };
            return TextFormatterEnglish;
        }());
        var DEFAULT_EXPORT = TextFormatterEnglish;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy90ZXh0LWZvcm1hdHRpbmctZW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0E7O0dBRUc7QUFFSDtJQUFBO0lBcUtBLENBQUM7SUFwS1csMENBQVcsR0FBbkIsVUFBb0IsQ0FBUyxFQUFFLFNBQWlCO1FBQzVDLE9BQU8sTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFJLENBQUMsU0FBSSxTQUFXLENBQUMsQ0FBQyxJQUFHLE9BQUssU0FBVyxDQUFBLENBQUMsQ0FBQztJQUM5RSxDQUFDO0lBQ0Q7Ozs7T0FJRztJQUNLLGdEQUFpQixHQUF6QixVQUEwQixNQUFjLEVBQUUsU0FBaUI7UUFDdkQsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFNBQVMsRUFBRSxFQUFFLENBQUMsRUFBRTtZQUNoQyxNQUFNLElBQUksR0FBRyxDQUFDO1NBQ2pCO1FBQ0QsT0FBTyxNQUFNLENBQUM7SUFDbEIsQ0FBQztJQUNEOzs7O09BSUc7SUFDSSwwQ0FBVyxHQUFsQixVQUFtQixHQUFXO1FBQzFCLElBQU0sY0FBYyxHQUFHLEdBQUcsQ0FBQyxPQUFPLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBRXRELE9BQU8sVUFBVSxDQUFDLGNBQWMsQ0FBQyxDQUFDO0lBQ3RDLENBQUM7SUFDRDs7Ozs7Ozs7T0FRRztJQUNJLHFDQUFNLEdBQWIsVUFBYyxDQUFTLEVBQUUsT0FBMkI7UUFBcEQsaUJBaUdDO1FBaEdHLDhDQUE4QztRQUM5QyxJQUFJLE9BQU8sQ0FBQyxLQUFLLFFBQVEsRUFBRTtZQUN2QixDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMzQjtRQUNELElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ1YsTUFBTSxJQUFJLEtBQUssQ0FBQyw4REFBNEQsT0FBTyxDQUFDLE1BQUcsQ0FBQyxDQUFDO1NBQzVGO1FBQ0QsSUFBTSxhQUFhLEdBQUcsVUFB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TyxlQUFlLENBQUM7SUFDM0IsQ0FBQztJQUNEOzs7O09BSUc7SUFDSSwyQ0FBWSxHQUFuQixVQUFvQixDQUFTLEVBQUUsT0FBMkI7UUFDdEQsSUFBSSxPQUFPLEVBQUU7WUFDVCxPQUFPLENBQUMsSUFBSSxHQUFHLFFBQVEsQ0FBQztTQUMzQjtRQUNELE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsT0FBTyxJQUFJLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsQ0FBQztJQUNyRSxDQUFDO0lBQ0Q7Ozs7T0FJRztJQUNJLDZDQUFjLEdBQXJCLFVBQXNCLENBQVMsRUFBRSxPQUEyQjtRQUN4RCxJQUFJLE9BQU8sRUFBRTtZQUNULE9BQU8sQ0FBQyxJQUFJLEdBQUcsVUFBVSxDQUFDO1NBQzdCO1FBQ0QsT0FBTyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxPQUFPLElBQUksRUFBRSxJQUFJLEVBQUUsVUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0lBQ3ZFLENBQUM7SUFDRDs7OztPQUlHO0lBQ0ksK0NBQWdCLEdBQXZCLFVBQXdCLENBQVMsRUFBRSxPQUEyQjtRQUMxRCxJQUFJLE9BQU8sRUFBRTtZQUNULE9BQU8sQ0FBQyxJQUFJLEdBQUcsWUFBWSxDQUFDO1NBQy9CO1FBQ0QsT0FBTyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxPQUFPLElBQUksRUFBRSxJQUFJLEVBQUUsWUFBWSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0lBQ3pFLENBQUM7SUFDTCwyQkFBQztBQUFELENBcktBLEFBcUtDLElBQUEiLCJmaWxlIjoic3JjL3RleHQtZm9ybWF0dGluZy1lbi5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFRleHRGb3JtYXRPcHRpb25zLCBUZXh0Rm9ybWF0dGVyLCBGb3JtYXR0ZXJUeXBlcyB9IGZyb20gXCIuL2Zvcm1hdHRlci1sYW5ndWFnZS5qc1wiO1xyXG4vKipcclxuICogTWFrZSBhIGNvbW1vbiBpbnRlcmZhY2UuIEVhY2ggbGFuZ3VhZ2Ugc2hvdWxkIGhhdmUgYSBjbGFzcyB0aGF0IGltcGxlbWVudHMgdGhlIGludGVyZmFjZS4gRm9yIHJlZ2lzdGVyaW5nIGEgbmV3IGxhbmd1YWdlLCBjcmVhdGUgYSBuZXcgY2xhc3MgZm9yIHRoZSBsYW5ndWFnZSBhbmQgcGFzcyBpdCB0byB0aGUgcmVnaXN0ZXIgZnVuY3Rpb24uXHJcbiAqL1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGV4dEZvcm1hdHRlckVuZ2xpc2ggaW1wbGVtZW50cyBUZXh0Rm9ybWF0dGVyIHtcclxuICAgIHByaXZhdGUgcm91bmROdW1iZXIobjogbnVtYmVyLCBkZWNQbGFjZXM6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIE51bWJlcihNYXRoLnJvdW5kKE51bWJlcihgJHtufWUke2RlY1BsYWNlc31gKSkgKyBgZS0ke2RlY1BsYWNlc31gKTtcclxuICAgIH1cclxuICAgIC8qKlxyXG4gICAgICogQWRkcyB0cmFpbGluZyB6ZXJvZXMgdG8gYSBzdHJpbmcgdGhhdCBjb250YWlucyBhIG51bWJlci5cclxuICAgICAqIEBwYXJhbSBudW1TdHIgSW5wdXQgc3RyaW5nIHRoYXQgbmVlZHMgdG8gYmUgZm9ybWF0dGVkLlxyXG4gICAgICogQHBhcmFtIGRlY1BsYWNlcyBOdW1iZXIgb2YgZGVjaW1hbCBwbGFjZXMgdGhhdCB0aGUgb3V0cHV0IHNob3VsZCBiZSByb3VuZGVkIHRvLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIGFkZFRyYWlsaW5nWmVyb2VzKG51bVN0cjogc3RyaW5nLCBkZWNQbGFjZXM6IG51bWJlcik6IHN0cmluZyB7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkZWNQbGFjZXM7ICsraSkge1xyXG4gICAgICAgICAgICBudW1TdHIgKz0gXCIwXCI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiBudW1TdHI7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIFBhcnNlcyBhIHN0cmluZyBhbmQgY29udmVydHMgaXQgdG8gYSBmbG9hdGluZy1wb2ludCBudW1iZXIgKHBhc3NlZCB0aHJvdWdoIHBhcnNlRmxvYXQoKSkuXHJcbiAgICAgKiBAcGFyYW0gc3RyIFN0cmluZyBjb250YWluaW5nIGEgbnVtYmVyLlxyXG4gICAgICogQHJldHVybnMgRmxvYXRpbmctcG9pbnQgbnVtYmVyLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgcGFyc2VOdW1iZXIoc3RyOiBzdHJpbmcpOiBudW1iZXIge1xyXG4gICAgICAgIGNvbnN0IHNhbml0aXplZElucHV0ID0gc3RyLnJlcGxhY2UoL1teLVxcLjAtOV0rL2csIFwiXCIpO1xyXG5cclxuICAgICAgICByZXR1cm4gcGFyc2VGbG9hdChzYW5pdGl6ZWRJbnB1dCk7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIEZvcm1hdHMgdGhlIG51bWJlciBwcm92aWRlZCBhcyBhbiBpbnB1dCBiYXNlZCBvbiB0aGUgcHJvdmlkZWQgb3B0aW9ucy5cclxuICAgICAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAgICAgKiBAcGFyYW0gb3B0aW9ucyBGb3JtYXR0aW5nIG9wdGlvbnMuIFZhbGlkIG9wdGlvbnMgYXJlIGFzIGZvbGxvd3M6XHJcbiAgICAgKiAtIHR5cGU6IChvcHRpb25hbCkgVmFsaWQgdmFsdWVzIGFyZSBcIm51bWJlclwiIHwgXCJjdXJyZW5jeVwiIHwgXCJwZXJjZW50YWdlXCIuXHJcbiAgICAgKiAtIGxhbmc6IChvcHRpb25hbCkgTGFuZ3VhZ2UgY29kZS4gRGVmYXVsdCBsYW5ndWFnZXMgYXJlIEVuZ2xpc2ggKFwiZW5cIikgYW5kIEZyZW5jaCAoXCJmclwiKS5cclxuICAgICAqIC0gZGVjUGxhY2VzOiAob3B0aW9uYWwpIE51bWJlciBvZiBkZWNpbWFsIHBsYWNlcyB0aGUgb3V0cHV0IHNob3VsZCBiZSByb3VuZGVkIHRvLlxyXG4gICAgICogLSBjdXJyZW5jeVN5bWJvbDogKG9wdGlvbmFsKSBUaGUgY3VycmVuY3kgc3ltYm9sIHRvIGJlIHVzZWQgaW4gdGhlIG91dHB1dC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGZvcm1hdChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyB7XHJcbiAgICAgICAgLy8gSWYgYG5gIGlzIGEgc3RyaW5nLCBjYWxsIHBhcnNlTnVtYmVyIG9uIGl0LlxyXG4gICAgICAgIGlmICh0eXBlb2YgbiA9PT0gXCJzdHJpbmdcIikge1xyXG4gICAgICAgICAgICBuID0gdGhpcy5wYXJzZU51bWJlcihuKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKGlzTmFOKG4pKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgZm9ybWF0KCkgLSBJbGxlZ2FsIGFyZ3VtZW50OiBFeHBlY3RlZCBhIG51bWJlciwgcmVjZWl2ZWQgJHt0eXBlb2Ygbn0uYCk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGNvbnN0IF9mb3JtYXROdW1iZXIgPSAobjogbnVtYmVyLCBvcHRpb25zPzogVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcgPT4ge1xyXG4gICAgICAgICAgICBsZXQgZm9ybWF0dGVkTnVtYmVyID0gXCJcIjtcclxuICAgICAgICAgICAgaWYgKHR5cGVvZiBvcHRpb25zLmRlY1BsYWNlcyA9PT0gXCJ1bmRlZmluZWRcIikge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZGVjUG9pbnRJbmRleCA9IG4udG9TdHJpbmcoKS5pbmRleE9mKFwiLlwiKTtcclxuICAgICAgICAgICAgICAgIGlmIChkZWNQb2ludEluZGV4ID4gLTEpIHtcclxuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLmRlY1BsYWNlcyA9IG4udG9TdHJpbmcoKS5sZW5ndGggLSBkZWNQb2ludEluZGV4IC0gMTtcclxuICAgICAgICAgICAgICAgICAgICBuID0gdGhpcy5yb3VuZE51bWJlcihuLCBvcHRpb25zLmRlY1BsYWNlcyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBuID0gdGhpcy5yb3VuZE51bWJlcihuLCBvcHRpb25zLmRlY1BsYWNlcyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgbGV0IG51bVN0ciA9IG4udG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgLy8gS2VlcCBuZWdhdGl2ZSBzaWduIGlmIG51bWJlciBpcyBuZWdhdGl2ZVxyXG4gICAgICAgICAgICAvLyBUT0RPOiBGaW5hbmNpYWwgbmVnYXRpdmUgbnVtYmVyIG5vdGF0aW9uPyBlLmcuICgxMjMpXHJcbiAgICAgICAgICAgIGlmIChuIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyICs9IFwiLVwiO1xyXG4gICAgICAgICAgICAgICAgbnVtU3RyID0gbnVtU3RyLnNsaWNlKDEpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIC8vIEdldCB0aGUgaW50ZWdlciBwYXJ0XHJcbiAgICAgICAgICAgIGNvbnN0IGRlY2ltYWxJbmRleCA9IG51bVN0ci5pbmRleE9mKFwiLlwiKTtcclxuICAgICAgICAgICAgbGV0IGludGVnZXJQYXJ0OiBzdHJpbmcgPSBkZWNpbWFsSW5kZXggPiAtMSA/IG51bVN0ci5zbGljZSgwLCBkZWNpbWFsSW5kZXgpIDogbnVtU3RyO1xyXG4gICAgICAgICAgICBjb25zdCBpbnRlZ2VyUGFydExlbmd0aCA9IGludGVnZXJQYXJ0Lmxlbmd0aDtcclxuXHJcbiAgICAgICAgICAgIC8vIEFkZCB0aG91c2FuZCBzZXBhcmF0b3JzLCBpZiBuZWVkZWRcclxuICAgICAgICAgICAgaWYgKGludGVnZXJQYXJ0TGVuZ3RoID4gMykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaW50ZWdlclBhcnREaWdpdHMgPSBpbnRlZ2VyUGFydC5zcGxpdChcIlwiKS5yZXZlcnNlKCk7XHJcbiAgICAgICAgICAgICAgICBpbnRlZ2VyUGFydCA9IGludGVnZXJQYXJ0RGlnaXRzXHJcbiAgICAgICAgICAgICAgICAgICAgLnJlZHVjZSgoZGlnaXRzLCBjdXJyZW50RGlnaXQsIGN1cnJlbnRJbmRleCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoY3VycmVudEluZGV4ID4gMCAmJiBjdXJyZW50SW5kZXggJSAzID09PSAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaWdpdHMucHVzaChcIixcIik7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGlnaXRzLnB1c2goY3VycmVudERpZ2l0KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRpZ2l0cztcclxuICAgICAgICAgICAgICAgICAgICB9LCBbXSlcclxuICAgICAgICAgICAgICAgICAgICAucmV2ZXJzZSgpXHJcbiAgICAgICAgICAgICAgICAgICAgLmpvaW4oXCJcIik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyICs9IGludGVnZXJQYXJ0O1xyXG4gICAgICAgICAgICAvLyBBZGQgZGVjaW1hbCBwb2ludCBhbmQgdGhlIGZyYWN0aW9uYWwgcGFydCwgaWYgYXBwcm9wcmlhdGUuXHJcbiAgICAgICAgICAgIGlmIChvcHRpb25zLmRlY1BsYWNlcykge1xyXG4gICAgICAgICAgICAgICAgaWYgKGRlY2ltYWxJbmRleCA+IC0xKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZnJhY3Rpb25hbFBhcnQgPSBudW1TdHIuc2xpY2UoZGVjaW1hbEluZGV4KTtcclxuICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgKz0gZnJhY3Rpb25hbFBhcnQ7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGZyYWN0aW9uYWxQYXJ0LnNsaWNlKDEpLmxlbmd0aCA8IG9wdGlvbnMuZGVjUGxhY2VzKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIEFkZCB0cmFpbGluZyB6ZXJvZXMuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciA9IHRoaXMuYWRkVHJhaWxpbmdaZXJvZXMoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLmRlY1BsYWNlcyAtIGZyYWN0aW9uYWxQYXJ0LnNsaWNlKDEpLmxlbmd0aCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIC8vIEFkZCB0cmFpbGluZyB6ZXJvZXMuXHJcbiAgICAgICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyICs9IFwiLlwiO1xyXG4gICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciA9IHRoaXMuYWRkVHJhaWxpbmdaZXJvZXMoZm9ybWF0dGVkTnVtYmVyLCBvcHRpb25zLmRlY1BsYWNlcyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcmV0dXJuIGZvcm1hdHRlZE51bWJlcjtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBjb25zdCBfZm9ybWF0Q3VycmVuY3kgPSAobjogbnVtYmVyLCBvcHRpb25zPzogVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBkZWZhdWx0Q3VycmVuY3lTeW1ib2wgPSBcIiRcIjtcclxuICAgICAgICAgICAgbGV0IGZvcm1hdHRlZE51bWJlciA9IF9mb3JtYXROdW1iZXIobiwgb3B0aW9ucyk7XHJcbiAgICAgICAgICAgIGlmIChvcHRpb25zLmN1cnJlbmN5U3ltYm9sKSB7XHJcbiAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgPSBvcHRpb25zLmN1cnJlbmN5U3ltYm9sICsgZm9ybWF0dGVkTnVtYmVyO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gZGVmYXVsdEN1cnJlbmN5U3ltYm9sICsgZm9ybWF0dGVkTnVtYmVyO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybiBmb3JtYXR0ZWROdW1iZXI7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgY29uc3QgX2Zvcm1hdFBlcmNlbnRhZ2UgPSAobjogbnVtYmVyLCBvcHRpb25zPzogVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcgPT4ge1xyXG4gICAgICAgICAgICBsZXQgZm9ybWF0dGVkTnVtYmVyID0gX2Zvcm1hdE51bWJlcihuLCBvcHRpb25zKTtcclxuICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gYCR7Zm9ybWF0dGVkTnVtYmVyfSVgO1xyXG4gICAgICAgICAgICByZXR1cm4gZm9ybWF0dGVkTnVtYmVyO1xyXG4gICAgICAgIH07XHJcbiAgICAgICAgY29uc3QgZm9ybWF0dGVyOiBGb3JtYXR0ZXJUeXBlcyA9IHtcclxuICAgICAgICAgICAgbnVtYmVyOiBfZm9ybWF0TnVtYmVyLFxyXG4gICAgICAgICAgICBjdXJyZW5jeTogX2Zvcm1hdEN1cnJlbmN5LFxyXG4gICAgICAgICAgICBwZXJjZW50YWdlOiBfZm9ybWF0UGVyY2VudGFnZSxcclxuICAgICAgICB9O1xyXG4gICAgICAgIGxldCBmb3JtYXR0ZWROdW1iZXIgPSBcIlwiO1xyXG4gICAgICAgIGlmIChvcHRpb25zLnR5cGUpIHtcclxuICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gZm9ybWF0dGVyW29wdGlvbnMudHlwZV0obiwgb3B0aW9ucyk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIERlZmF1bHQgdG8gbnVtYmVyXHJcbiAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciA9IGZvcm1hdHRlcltcIm51bWJlclwiXShuLCBvcHRpb25zKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIGZvcm1hdHRlZE51bWJlcjtcclxuICAgIH1cclxuICAgIC8qKlxyXG4gICAgICogQ29udmVuaWVuY2UgZnVuY3Rpb24uIEVxdWl2YWxlbnQgdG8gY2FsbGluZyBbW2Zvcm1hdF1dIHdpdGggYG9wdGlvbnMudHlwZSA9IFwibnVtYmVyXCJgXHJcbiAgICAgKiBAcGFyYW0gbiBOdW1iZXIgdG8gYmUgZm9ybWF0dGVkLlxyXG4gICAgICogQHBhcmFtIG9wdGlvbnMgRm9ybWF0dGluZyBvcHRpb25zLiBTZWUgW1tmb3JtYXRdXSBmb3IgZGV0YWlscy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGZvcm1hdE51bWJlcihuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyB7XHJcbiAgICAgICAgaWYgKG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgb3B0aW9ucy50eXBlID0gXCJudW1iZXJcIjtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuZm9ybWF0KG4sIG9wdGlvbnMgfHwgeyB0eXBlOiBcIm51bWJlclwiLCBsYW5nOiBcImVuXCIgfSk7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIENvbnZlbmllbmNlIGZ1bmN0aW9uLiBFcXVpdmFsZW50IHRvIGNhbGxpbmcgW1tmb3JtYXRdXSB3aXRoIGBvcHRpb25zLnR5cGUgPSBcImN1cnJlbmN5XCJgXHJcbiAgICAgKiBAcGFyYW0gbiBOdW1iZXIgdG8gYmUgZm9ybWF0dGVkLlxyXG4gICAgICogQHBhcmFtIG9wdGlvbnMgRm9ybWF0dGluZyBvcHRpb25zLiBTZWUgW1tmb3JtYXRdXSBmb3IgZGV0YWlscy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGZvcm1hdEN1cnJlbmN5KG46IG51bWJlciwgb3B0aW9ucz86IFRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nIHtcclxuICAgICAgICBpZiAob3B0aW9ucykge1xyXG4gICAgICAgICAgICBvcHRpb25zLnR5cGUgPSBcImN1cnJlbmN5XCI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiB0aGlzLmZvcm1hdChuLCBvcHRpb25zIHx8IHsgdHlwZTogXCJjdXJyZW5jeVwiLCBsYW5nOiBcImVuXCIgfSk7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIENvbnZlbmllbmNlIGZ1bmN0aW9uLiBFcXVpdmFsZW50IHRvIGNhbGxpbmcgW1tmb3JtYXRdXSB3aXRoIGBvcHRpb25zLnR5cGUgPSBcInBlcmNlbnRhZ2VcImBcclxuICAgICAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAgICAgKiBAcGFyYW0gb3B0aW9ucyBGb3JtYXR0aW5nIG9wdGlvbnMuIFNlZSBbW2Zvcm1hdF1dIGZvciBkZXRhaWxzLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZm9ybWF0UGVyY2VudGFnZShuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyB7XHJcbiAgICAgICAgaWYgKG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgb3B0aW9ucy50eXBlID0gXCJwZXJjZW50YWdlXCI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiB0aGlzLmZvcm1hdChuLCBvcHRpb25zIHx8IHsgdHlwZTogXCJwZXJjZW50YWdlXCIsIGxhbmc6IFwiZW5cIiB9KTtcclxuICAgIH1cclxufVxyXG4iXX0=

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/formatting/src/text-formatting-fr.js", function(require, exports, module) {
        var TextFormatterFrench = /** @class */ (function() {
            function TextFormatterFrench() {}
            TextFormatterFrench.prototype.roundNumber = function(n, decPlaces) {
                return Number(Math.round(Number(n + "e" + decPlaces)) + ("e-" + decPlaces));
            };
            /**
             * Adds trailing zeroes to a string that contains a number.
             * @param numStr Input string that needs to be formatted.
             * @param decPlaces Number of decimal places that the output should be rounded to.
             */
            TextFormatterFrench.prototype.addTrailingZeroes = function(numStr, decPlaces) {
                for (var i = 0; i < decPlaces; ++i) {
                    numStr += "0";
                }
                return numStr;
            };
            /**
             * Parses a string and converts it to a floating-point number (passed through parseFloat()).
             * @param str String containing a number.
             * @returns Floating-point number.
             */
            TextFormatterFrench.prototype.parseNumber = function(str) {
                var sanitizedInput = str.replace(/,/g, ".").replace(/[^-\.0-9]+/g, "");
                return parseFloat(sanitizedInput);
            };
            /**
             * Formats the number provided as an input based on the provided options.
             * @param n Number to be formatted.
             * @param options Formatting options. Valid options are as follows:
             * - type: (optional) Valid values are "number" | "currency" | "percentage".
             * - lang: (optional) Language code. Default languages are English ("en") and French ("fr").
             * - decPlaces: (optional) Number of decimal places that the output should be rounded to.
             * - currencySymbol: (optional) The currency symbol to be used in the output.
             */
            TextFormatterFrench.prototype.format = function(n, options) {
                var _this = this;
                // If `n` is a string, call parseNumber on it.
                if (typeof n === "string") {
                    n = this.parseNumber(n);
                }
                if (isNaN(n)) {
                    throw new Error("format() - Illegal argument: Expected a number, received " + typeof n + ".");
                }
                var _formatNumber = function(n, options) {
                    var formattedNumber = "";
                    if (typeof options.decPlaces === "undefined") {
                        var decPointIndex = n.toString().indexOf(".");
                        if (decPointIndex > -1) {
                            options.decPlaces = n.toString().length - decPointIndex - 1;
                            n = _this.roundNumber(n, options.decPlaces);
                        }
                    } else {
                        n = _this.roundNumber(n, options.decPlaces);
                    }
                    var numStr = n.toString();
                    // Keep negative sign if number is negative
                    // TODO: Financial negative number notation? e.g. (123)
                    if (n < 0) {
                        formattedNumber += "-";
                        numStr = numStr.slice(1);
                    }
                    // Get the integer part
                    var decimalIndex = numStr.indexOf(".");
                    var integerPart = decimalIndex > -1 ? numStr.slice(0, decimalIndex) : numStr;
                    var integerPartLength = integerPart.length;
                    // Add thousand separators, if needed
                    if (integerPartLength > 3) {
                        var integerPartDigits = integerPart.split("").reverse();
                        integerPart = integerPartDigits
                            .reduce(function(digits, currentDigit, currentIndex) {
                                if (currentIndex > 0 && currentIndex % 3 === 0) {
                                    digits.push(" ");
                                }
                                digits.push(currentDigit);
                                return digits;
                            }, [])
                            .reverse()
                            .join("");
                    }
                    formattedNumber += integerPart;
                    // Add decimal point and the fractional part, if appropriate.
                    if (options.decPlaces) {
                        if (decimalIndex > -1) {
                            var fractionalPart = numStr.slice(decimalIndex);
                            formattedNumber += fractionalPart;
                            formattedNumber = formattedNumber.replace(".", ",");
                            if (fractionalPart.slice(1).length < options.decPlaces) {
                                // Add trailing zeroes.
                                formattedNumber = _this.addTrailingZeroes(formattedNumber, options.decPlaces - fractionalPart.slice(1).length);
                            }
                        } else {
                            // Add trailing zeroes.
                            formattedNumber += ",";
                            formattedNumber = _this.addTrailingZeroes(formattedNumber, options.decPlaces);
                        }
                    }
                    return formattedNumber;
                };
                var _formatCurrency = function(n, options) {
                    var defaultCurrencySymbol = "$";
                    var formattedNumber = _formatNumber(n, options);
                    if (options.currencySymbol) {
                        formattedNumber = formattedNumber + " " + options.currencySymbol;
                    } else {
                        formattedNumber = formattedNumber + " " + defaultCurrencySymbol;
                    }
                    return formattedNumber;
                };
                var _formatPercentage = function(n, options) {
                    var formattedNumber = _formatNumber(n, options);
                    formattedNumber = formattedNumber + " %";
                    return formattedNumber;
                };
                var formatter = {
                    number: _formatNumber,
                    currency: _formatCurrency,
                    percentage: _formatPercentage,
                };
                var formattedNumber = "";
                if (options.type) {
                    formattedNumber = formatter[options.type](n, options);
                }
                // Default to number
                else {
                    formattedNumber = formatter["number"](n, options);
                }
                return formattedNumber;
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "number"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterFrench.prototype.formatNumber = function(n, options) {
                if (options) {
                    options.type = "number";
                }
                return this.format(n, options || {
                    type: "number",
                    lang: "fr"
                });
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "currency"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterFrench.prototype.formatCurrency = function(n, options) {
                if (options) {
                    options.type = "currency";
                }
                return this.format(n, options || {
                    type: "currency",
                    lang: "fr"
                });
            };
            /**
             * Convenience function. Equivalent to calling [[format]] with `options.type = "percentage"`
             * @param n Number to be formatted.
             * @param options Formatting options. See [[format]] for details.
             */
            TextFormatterFrench.prototype.formatPercentage = function(n, options) {
                if (options) {
                    options.type = "percentage";
                }
                return this.format(n, options || {
                    type: "percentage",
                    lang: "fr"
                });
            };
            return TextFormatterFrench;
        }());
        var DEFAULT_EXPORT = TextFormatterFrench;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy90ZXh0LWZvcm1hdHRpbmctZnIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7SUFBQTtJQXdLQSxDQUFDO0lBdktXLHlDQUFXLEdBQW5CLFVBQW9CLENBQVMsRUFBRSxTQUFpQjtRQUM1QyxPQUFPLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sQ0FBSSxDQUFDLFNBQUksU0FBVyxDQUFDLENBQUMsSUFBRyxPQUFLLFNBQVcsQ0FBQSxDQUFDLENBQUM7SUFDOUUsQ0FBQztJQUNEOzs7O09BSUc7SUFDSywrQ0FBaUIsR0FBekIsVUFBMEIsTUFBYyxFQUFFLFNBQWlCO1FBQ3ZELEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxTQUFTLEVBQUUsRUFBRSxDQUFDLEVBQUU7WUFDaEMsTUFBTSxJQUFJLEdBQUcsQ0FBQztTQUNqQjtRQUNELE9BQU8sTUFBTSxDQUFDO0lBQ2xCLENBQUM7SUFDRDs7OztPQUlHO0lBQ0kseUNBQVcsR0FBbEIsVUFBbUIsR0FBVztRQUMxQixJQUFNLGNBQWMsR0FBRyxHQUFHLENBQUMsT0FBTyxDQUFDLElBQUksRUFBRSxHQUFHLENBQUMsQ0FBQyxPQUFPLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBRXpFLE9BQU8sVUFBVSxDQUFDLGNBQWMsQ0FBQyxDQUFDO0lBQ3RDLENBQUM7SUFDRDs7Ozs7Ozs7T0FRRztJQUNJLG9DQUFNLEdBQWIsVUFBYyxDQUFTLEVBQUUsT0FBMkI7UUFBcEQsaUJBa0dDO1FBakdHLDhDQUE4QztRQUM5QyxJQUFJLE9BQU8sQ0FBQyxLQUFLLFFBQVEsRUFBRTtZQUN2QixDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQztTQUMzQjtRQUNELElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ1YsTUFBTSxJQUFJLEtBQUssQ0FBQyw4REFBNEQsT0FBTyxDQUFDLE1BQUcsQ0FBQyxDQUFDO1NBQzVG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dGVudCI6WyJpbXBvcnQgeyBUZXh0Rm9ybWF0T3B0aW9ucywgVGV4dEZvcm1hdHRlciwgRm9ybWF0dGVyVHlwZXMgfSBmcm9tIFwiLi9mb3JtYXR0ZXItbGFuZ3VhZ2UuanNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHRGb3JtYXR0ZXJGcmVuY2ggaW1wbGVtZW50cyBUZXh0Rm9ybWF0dGVyIHtcclxuICAgIHByaXZhdGUgcm91bmROdW1iZXIobjogbnVtYmVyLCBkZWNQbGFjZXM6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIE51bWJlcihNYXRoLnJvdW5kKE51bWJlcihgJHtufWUke2RlY1BsYWNlc31gKSkgKyBgZS0ke2RlY1BsYWNlc31gKTtcclxuICAgIH1cclxuICAgIC8qKlxyXG4gICAgICogQWRkcyB0cmFpbGluZyB6ZXJvZXMgdG8gYSBzdHJpbmcgdGhhdCBjb250YWlucyBhIG51bWJlci5cclxuICAgICAqIEBwYXJhbSBudW1TdHIgSW5wdXQgc3RyaW5nIHRoYXQgbmVlZHMgdG8gYmUgZm9ybWF0dGVkLlxyXG4gICAgICogQHBhcmFtIGRlY1BsYWNlcyBOdW1iZXIgb2YgZGVjaW1hbCBwbGFjZXMgdGhhdCB0aGUgb3V0cHV0IHNob3VsZCBiZSByb3VuZGVkIHRvLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIGFkZFRyYWlsaW5nWmVyb2VzKG51bVN0cjogc3RyaW5nLCBkZWNQbGFjZXM6IG51bWJlcik6IHN0cmluZyB7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkZWNQbGFjZXM7ICsraSkge1xyXG4gICAgICAgICAgICBudW1TdHIgKz0gXCIwXCI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiBudW1TdHI7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIFBhcnNlcyBhIHN0cmluZyBhbmQgY29udmVydHMgaXQgdG8gYSBmbG9hdGluZy1wb2ludCBudW1iZXIgKHBhc3NlZCB0aHJvdWdoIHBhcnNlRmxvYXQoKSkuXHJcbiAgICAgKiBAcGFyYW0gc3RyIFN0cmluZyBjb250YWluaW5nIGEgbnVtYmVyLlxyXG4gICAgICogQHJldHVybnMgRmxvYXRpbmctcG9pbnQgbnVtYmVyLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgcGFyc2VOdW1iZXIoc3RyOiBzdHJpbmcpOiBudW1iZXIge1xyXG4gICAgICAgIGNvbnN0IHNhbml0aXplZElucHV0ID0gc3RyLnJlcGxhY2UoLywvZywgXCIuXCIpLnJlcGxhY2UoL1teLVxcLjAtOV0rL2csIFwiXCIpO1xyXG5cclxuICAgICAgICByZXR1cm4gcGFyc2VGbG9hdChzYW5pdGl6ZWRJbnB1dCk7XHJcbiAgICB9XHJcbiAgICAvKipcclxuICAgICAqIEZvcm1hdHMgdGhlIG51bWJlciBwcm92aWRlZCBhcyBhbiBpbnB1dCBiYXNlZCBvbiB0aGUgcHJvdmlkZWQgb3B0aW9ucy5cclxuICAgICAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAgICAgKiBAcGFyYW0gb3B0aW9ucyBGb3JtYXR0aW5nIG9wdGlvbnMuIFZhbGlkIG9wdGlvbnMgYXJlIGFzIGZvbGxvd3M6XHJcbiAgICAgKiAtIHR5cGU6IChvcHRpb25hbCkgVmFsaWQgdmFsdWVzIGFyZSBcIm51bWJlclwiIHwgXCJjdXJyZW5jeVwiIHwgXCJwZXJjZW50YWdlXCIuXHJcbiAgICAgKiAtIGxhbmc6IChvcHRpb25hbCkgTGFuZ3VhZ2UgY29kZS4gRGVmYXVsdCBsYW5ndWFnZXMgYXJlIEVuZ2xpc2ggKFwiZW5cIikgYW5kIEZyZW5jaCAoXCJmclwiKS5cclxuICAgICAqIC0gZGVjUGxhY2VzOiAob3B0aW9uYWwpIE51bWJlciBvZiBkZWNpbWFsIHBsYWNlcyB0aGF0IHRoZSBvdXRwdXQgc2hvdWxkIGJlIHJvdW5kZWQgdG8uXHJcbiAgICAgKiAtIGN1cnJlbmN5U3ltYm9sOiAob3B0aW9uYWwpIFRoZSBjdXJyZW5jeSBzeW1ib2wgdG8gYmUgdXNlZCBpbiB0aGUgb3V0cHV0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZm9ybWF0KG46IG51bWJlciwgb3B0aW9ucz86IFRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nIHtcclxuICAgICAgICAvLyBJZiBgbmAgaXMgYSBzdHJpbmcsIGNhbGwgcGFyc2VOdW1iZXIgb24gaXQuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBuID09PSBcInN0cmluZ1wiKSB7XHJcbiAgICAgICAgICAgIG4gPSB0aGlzLnBhcnNlTnVtYmVyKG4pO1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoaXNOYU4obikpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBmb3JtYXQoKSAtIElsbGVnYWwgYXJndW1lbnQ6IEV4cGVjdGVkIGEgbnVtYmVyLCByZWNlaXZlZCAke3R5cGVvZiBufS5gKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgY29uc3QgX2Zvcm1hdE51bWJlciA9IChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyA9PiB7XHJcbiAgICAgICAgICAgIGxldCBmb3JtYXR0ZWROdW1iZXIgPSBcIlwiO1xyXG4gICAgICAgICAgICBpZiAodHlwZW9mIG9wdGlvbnMuZGVjUGxhY2VzID09PSBcInVuZGVmaW5lZFwiKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBkZWNQb2ludEluZGV4ID0gbi50b1N0cmluZygpLmluZGV4T2YoXCIuXCIpO1xyXG4gICAgICAgICAgICAgICAgaWYgKGRlY1BvaW50SW5kZXggPiAtMSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMuZGVjUGxhY2VzID0gbi50b1N0cmluZygpLmxlbmd0aCAtIGRlY1BvaW50SW5kZXggLSAxO1xyXG4gICAgICAgICAgICAgICAgICAgIG4gPSB0aGlzLnJvdW5kTnVtYmVyKG4sIG9wdGlvbnMuZGVjUGxhY2VzKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIG4gPSB0aGlzLnJvdW5kTnVtYmVyKG4sIG9wdGlvbnMuZGVjUGxhY2VzKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBsZXQgbnVtU3RyID0gbi50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAvLyBLZWVwIG5lZ2F0aXZlIHNpZ24gaWYgbnVtYmVyIGlzIG5lZ2F0aXZlXHJcbiAgICAgICAgICAgIC8vIFRPRE86IEZpbmFuY2lhbCBuZWdhdGl2ZSBudW1iZXIgbm90YXRpb24/IGUuZy4gKDEyMylcclxuICAgICAgICAgICAgaWYgKG4gPCAwKSB7XHJcbiAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgKz0gXCItXCI7XHJcbiAgICAgICAgICAgICAgICBudW1TdHIgPSBudW1TdHIuc2xpY2UoMSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgLy8gR2V0IHRoZSBpbnRlZ2VyIHBhcnRcclxuICAgICAgICAgICAgY29uc3QgZGVjaW1hbEluZGV4ID0gbnVtU3RyLmluZGV4T2YoXCIuXCIpO1xyXG4gICAgICAgICAgICBsZXQgaW50ZWdlclBhcnQ6IHN0cmluZyA9IGRlY2ltYWxJbmRleCA+IC0xID8gbnVtU3RyLnNsaWNlKDAsIGRlY2ltYWxJbmRleCkgOiBudW1TdHI7XHJcbiAgICAgICAgICAgIGNvbnN0IGludGVnZXJQYXJ0TGVuZ3RoID0gaW50ZWdlclBhcnQubGVuZ3RoO1xyXG5cclxuICAgICAgICAgICAgLy8gQWRkIHRob3VzYW5kIHNlcGFyYXRvcnMsIGlmIG5lZWRlZFxyXG4gICAgICAgICAgICBpZiAoaW50ZWdlclBhcnRMZW5ndGggPiAzKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBpbnRlZ2VyUGFydERpZ2l0cyA9IGludGVnZXJQYXJ0LnNwbGl0KFwiXCIpLnJldmVyc2UoKTtcclxuICAgICAgICAgICAgICAgIGludGVnZXJQYXJ0ID0gaW50ZWdlclBhcnREaWdpdHNcclxuICAgICAgICAgICAgICAgICAgICAucmVkdWNlKChkaWdpdHMsIGN1cnJlbnREaWdpdCwgY3VycmVudEluZGV4KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjdXJyZW50SW5kZXggPiAwICYmIGN1cnJlbnRJbmRleCAlIDMgPT09IDApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpZ2l0cy5wdXNoKFwiIFwiKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkaWdpdHMucHVzaChjdXJyZW50RGlnaXQpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZGlnaXRzO1xyXG4gICAgICAgICAgICAgICAgICAgIH0sIFtdKVxyXG4gICAgICAgICAgICAgICAgICAgIC5yZXZlcnNlKClcclxuICAgICAgICAgICAgICAgICAgICAuam9pbihcIlwiKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgKz0gaW50ZWdlclBhcnQ7XHJcbiAgICAgICAgICAgIC8vIEFkZCBkZWNpbWFsIHBvaW50IGFuZCB0aGUgZnJhY3Rpb25hbCBwYXJ0LCBpZiBhcHByb3ByaWF0ZS5cclxuICAgICAgICAgICAgaWYgKG9wdGlvbnMuZGVjUGxhY2VzKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZGVjaW1hbEluZGV4ID4gLTEpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBmcmFjdGlvbmFsUGFydCA9IG51bVN0ci5zbGljZShkZWNpbWFsSW5kZXgpO1xyXG4gICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciArPSBmcmFjdGlvbmFsUGFydDtcclxuICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgPSBmb3JtYXR0ZWROdW1iZXIucmVwbGFjZShcIi5cIiwgXCIsXCIpO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChmcmFjdGlvbmFsUGFydC5zbGljZSgxKS5sZW5ndGggPCBvcHRpb25zLmRlY1BsYWNlcykge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBBZGQgdHJhaWxpbmcgemVyb2VzLlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgPSB0aGlzLmFkZFRyYWlsaW5nWmVyb2VzKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5kZWNQbGFjZXMgLSBmcmFjdGlvbmFsUGFydC5zbGljZSgxKS5sZW5ndGgsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBBZGQgdHJhaWxpbmcgemVyb2VzLlxyXG4gICAgICAgICAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciArPSBcIixcIjtcclxuICAgICAgICAgICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgPSB0aGlzLmFkZFRyYWlsaW5nWmVyb2VzKGZvcm1hdHRlZE51bWJlciwgb3B0aW9ucy5kZWNQbGFjZXMpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybiBmb3JtYXR0ZWROdW1iZXI7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgY29uc3QgX2Zvcm1hdEN1cnJlbmN5ID0gKG46IG51bWJlciwgb3B0aW9ucz86IFRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZGVmYXVsdEN1cnJlbmN5U3ltYm9sID0gXCIkXCI7XHJcbiAgICAgICAgICAgIGxldCBmb3JtYXR0ZWROdW1iZXIgPSBfZm9ybWF0TnVtYmVyKG4sIG9wdGlvbnMpO1xyXG4gICAgICAgICAgICBpZiAob3B0aW9ucy5jdXJyZW5jeVN5bWJvbCkge1xyXG4gICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gZm9ybWF0dGVkTnVtYmVyICsgXCIgXCIgKyBvcHRpb25zLmN1cnJlbmN5U3ltYm9sO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gZm9ybWF0dGVkTnVtYmVyICsgXCIgXCIgKyBkZWZhdWx0Q3VycmVuY3lTeW1ib2w7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcmV0dXJuIGZvcm1hdHRlZE51bWJlcjtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBjb25zdCBfZm9ybWF0UGVyY2VudGFnZSA9IChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyA9PiB7XHJcbiAgICAgICAgICAgIGxldCBmb3JtYXR0ZWROdW1iZXIgPSBfZm9ybWF0TnVtYmVyKG4sIG9wdGlvbnMpO1xyXG4gICAgICAgICAgICBmb3JtYXR0ZWROdW1iZXIgPSBgJHtmb3JtYXR0ZWROdW1iZXJ9ICVgO1xyXG4gICAgICAgICAgICByZXR1cm4gZm9ybWF0dGVkTnVtYmVyO1xyXG4gICAgICAgIH07XHJcbiAgICAgICAgY29uc3QgZm9ybWF0dGVyOiBGb3JtYXR0ZXJUeXBlcyA9IHtcclxuICAgICAgICAgICAgbnVtYmVyOiBfZm9ybWF0TnVtYmVyLFxyXG4gICAgICAgICAgICBjdXJyZW5jeTogX2Zvcm1hdEN1cnJlbmN5LFxyXG4gICAgICAgICAgICBwZXJjZW50YWdlOiBfZm9ybWF0UGVyY2VudGFnZSxcclxuICAgICAgICB9O1xyXG4gICAgICAgIGxldCBmb3JtYXR0ZWROdW1iZXIgPSBcIlwiO1xyXG4gICAgICAgIGlmIChvcHRpb25zLnR5cGUpIHtcclxuICAgICAgICAgICAgZm9ybWF0dGVkTnVtYmVyID0gZm9ybWF0dGVyW29wdGlvbnMudHlwZV0obiwgb3B0aW9ucyk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIERlZmF1bHQgdG8gbnVtYmVyXHJcbiAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgIGZvcm1hdHRlZE51bWJlciA9IGZvcm1hdHRlcltcIm51bWJlclwiXShuLCBvcHRpb25zKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIGZvcm1hdHRlZE51bWJlcjtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIENvbnZlbmllbmNlIGZ1bmN0aW9uLiBFcXVpdmFsZW50IHRvIGNhbGxpbmcgW1tmb3JtYXRdXSB3aXRoIGBvcHRpb25zLnR5cGUgPSBcIm51bWJlclwiYFxyXG4gICAgICogQHBhcmFtIG4gTnVtYmVyIHRvIGJlIGZvcm1hdHRlZC5cclxuICAgICAqIEBwYXJhbSBvcHRpb25zIEZvcm1hdHRpbmcgb3B0aW9ucy4gU2VlIFtbZm9ybWF0XV0gZm9yIGRldGFpbHMuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBmb3JtYXROdW1iZXIobjogbnVtYmVyLCBvcHRpb25zPzogVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcge1xyXG4gICAgICAgIGlmIChvcHRpb25zKSB7XHJcbiAgICAgICAgICAgIG9wdGlvbnMudHlwZSA9IFwibnVtYmVyXCI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiB0aGlzLmZvcm1hdChuLCBvcHRpb25zIHx8IHsgdHlwZTogXCJudW1iZXJcIiwgbGFuZzogXCJmclwiIH0pO1xyXG4gICAgfVxyXG4gICAgLyoqXHJcbiAgICAgKiBDb252ZW5pZW5jZSBmdW5jdGlvbi4gRXF1aXZhbGVudCB0byBjYWxsaW5nIFtbZm9ybWF0XV0gd2l0aCBgb3B0aW9ucy50eXBlID0gXCJjdXJyZW5jeVwiYFxyXG4gICAgICogQHBhcmFtIG4gTnVtYmVyIHRvIGJlIGZvcm1hdHRlZC5cclxuICAgICAqIEBwYXJhbSBvcHRpb25zIEZvcm1hdHRpbmcgb3B0aW9ucy4gU2VlIFtbZm9ybWF0XV0gZm9yIGRldGFpbHMuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBmb3JtYXRDdXJyZW5jeShuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZyB7XHJcbiAgICAgICAgaWYgKG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgb3B0aW9ucy50eXBlID0gXCJjdXJyZW5jeVwiO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gdGhpcy5mb3JtYXQobiwgb3B0aW9ucyB8fCB7IHR5cGU6IFwiY3VycmVuY3lcIiwgbGFuZzogXCJmclwiIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogQ29udmVuaWVuY2UgZnVuY3Rpb24uIEVxdWl2YWxlbnQgdG8gY2FsbGluZyBbW2Zvcm1hdF1dIHdpdGggYG9wdGlvbnMudHlwZSA9IFwicGVyY2VudGFnZVwiYFxyXG4gICAgICogQHBhcmFtIG4gTnVtYmVyIHRvIGJlIGZvcm1hdHRlZC5cclxuICAgICAqIEBwYXJhbSBvcHRpb25zIEZvcm1hdHRpbmcgb3B0aW9ucy4gU2VlIFtbZm9ybWF0XV0gZm9yIGRldGFpbHMuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBmb3JtYXRQZXJjZW50YWdlKG46IG51bWJlciwgb3B0aW9ucz86IFRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nIHtcclxuICAgICAgICBpZiAob3B0aW9ucykge1xyXG4gICAgICAgICAgICBvcHRpb25zLnR5cGUgPSBcInBlcmNlbnRhZ2VcIjtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuZm9ybWF0KG4sIG9wdGlvbnMgfHwgeyB0eXBlOiBcInBlcmNlbnRhZ2VcIiwgbGFuZzogXCJmclwiIH0pO1xyXG4gICAgfVxyXG59XHJcbiJdfQ==

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/formatting/src/date-formatting-en.js", function(require, exports, module) {
        var formatterlanguagejs = require("./formatter-language.js")
        var DateFormatterEnglish = /** @class */ (function() {
            function DateFormatterEnglish() {}
            /**
             * Returns the current date.
             */
            DateFormatterEnglish.prototype.today = function() {
                return new Date();
            };
            /**
             * Takes a number (0-11) or Date object and returns the number of days in that month. Can account for leap years.
             * @param date - The month, either a Date or the number of the month.
             * @param year - Used to check for leap years. Defaults to the current year, can be overriden by the input or by the Date object.
             */
            DateFormatterEnglish.prototype.getMonthDays = function(date, year) {
                if (year === void 0) {
                    year = this.today().getFullYear();
                }
                if (typeof date === "number" && (date > 11 || date < 0)) {
                    throw new Error("Function getMonthDays() -> Invalid month value received: " + date);
                }
                var monthNum = typeof date === "number" ? date : date.getMonth();
                var isLeapYear = false;
                if (typeof date === "object") {
                    year = date.getFullYear();
                } else if (year == undefined || year == 0) {
                    year = this.today().getFullYear();
                }
                if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0 || year == 2000) {
                    isLeapYear = true;
                }
                return monthNum == 1 && isLeapYear ? 29 : DateFormatterEnglish.monthsList[monthNum].days;
            };
            /**
             * Takes a number for the year, a number for the month, and a number for the day. Returns true if that date is valid.
             * @param year - Must be a 4 digit number.
             * @param month - Must be from 0-11.
             * @param day - Must be greater than 0, upper limit is determined by the month inputted.
             */
            DateFormatterEnglish.prototype.isValidDate = function(year, month, day) {
                if (year >= 1000 && year <= 9999) {
                    if (month >= 0 && month <= 11) {
                        if (day >= 1 && day <= this.getMonthDays(month, year)) {
                            return true;
                        } else {
                            throw new Error("Function isValidDate() -> Invalid day received: " + day);
                        }
                    } else {
                        throw new Error("Function isValidDate() -> Invalid month received: " + month);
                    }
                } else {
                    throw new Error("Function isValidDate() -> Invalid year received: " + year);
                }
            };
            /**
             * Takes a number (0-11) or a Date object, and returns the name of that month.
             * See [[activeLanguage]] for more details.
             * @param date - The month, either a Date object or the number of the month.
             * @param abbreviated - Whether to return the full name of the month, or the shortened version. Defaults to false.
             */
            DateFormatterEnglish.prototype.getMonthName = function(date, abbreviated) {
                if (abbreviated === void 0) {
                    abbreviated = false;
                }
                if (typeof date === "number" && (date > 11 || date < 0)) {
                    throw new Error("Function getMonthName() -> Invalid month value received: " + date);
                }
                var monthNum = typeof date === "number" ? date : date.getMonth();
                var monthName = abbreviated ?
                    DateFormatterEnglish.monthsList[monthNum].shortName :
                    DateFormatterEnglish.monthsList[monthNum].fullName;
                return monthName;
            };
            /**
             * Takes a number (1-31) or Date object and returns the suffix for the day.
             * See [[activeLanguage]] for more details.
             * @param date - The day, either a number or a Date object.
             */
            DateFormatterEnglish.prototype.getDateSuffix = function(date) {
                if (typeof date === "number" && (date > 31 || date < 0)) {
                    throw new Error("Function getDateSuffix() -> Invalid date value received: " + date);
                }
                var dateNum = typeof date === "number" ? date : date.getDate();
                var dateSuffix;
                if (dateNum % 10 == 1 && dateNum != 11) {
                    dateSuffix = "st";
                } else if (dateNum % 10 == 2 && dateNum != 12) {
                    dateSuffix = "nd";
                } else if (dateNum % 10 == 3 && dateNum != 13) {
                    dateSuffix = "rd";
                } else {
                    dateSuffix = "th";
                }
                return dateSuffix;
            };
            /**
             * Takes a date string and a string for the format of that date string. Returns a Date object corresponding to the input
             * @param str - The inputted string for the date.
             * @param format - A string with the format of the inputted date string.
             */
            DateFormatterEnglish.prototype.parseDate = function(str, format) {
                var parsedDate = new Date();
                format = format.toLowerCase();
                var monthInput = {
                    format: "",
                    content: ""
                };
                var yearInput = {
                    format: "",
                    content: ""
                };
                var dayInput = {
                    format: "",
                    content: ""
                };
                var formatParts = [{
                        format: "yyyy"
                    },
                    {
                        format: "yy"
                    },
                    {
                        format: "mmmm"
                    },
                    {
                        format: "mmm"
                    },
                    {
                        format: "mm"
                    },
                    {
                        format: "m"
                    },
                    {
                        format: "dddd"
                    },
                    {
                        format: "ddd"
                    },
                    {
                        format: "dd"
                    },
                    {
                        format: "d"
                    }
                ];
                var strToArr = str.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                var formatToArr = format.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                if (strToArr.length != 3) {
                    throw new Error("Function parseDate() -> Invalid date string received: " + str);
                }
                if (formatToArr.length != 3) {
                    throw new Error("Function parseDate() -> Invalid format string received: " + format);
                }
                for (var i = 0; i < formatParts.length; i++) {
                    if (formatToArr.indexOf(formatParts[i].format) != -1) {
                        var index = formatToArr.indexOf(formatParts[i].format);
                        if (formatParts[i].format[0] === "y") {
                            yearInput.format = formatToArr[index];
                            yearInput.content = strToArr[index];
                        } else if (formatParts[i].format[0] === "m") {
                            monthInput.format = formatToArr[index];
                            monthInput.content = strToArr[index];
                        } else {
                            dayInput.format = formatToArr[index];
                            dayInput.content = strToArr[index];
                        }
                    }
                }
                // If input year is 2 digits, selects the closest year to the current year
                if (yearInput.format === "yy" && yearInput.content.length === 2) {
                    var currentYear = this.today().getFullYear();
                    var futureYear = Number("20" + yearInput.content);
                    var pastYear = Number("19" + yearInput.content);
                    yearInput.content = (Math.abs(currentYear - futureYear) < Math.abs(currentYear - pastYear) ?
                        futureYear :
                        pastYear).toString();
                } else if (yearInput.format !== "yyyy") {
                    throw new Error("Function parseDate() -> Invalid year format string received: " + yearInput.format);
                }
                // Find the numeric value of a month given the name of the month (either full or abbreviated)
                if (monthInput.format == "mmmm") {
                    monthInput.content = DateFormatterEnglish.monthsList
                        .filter(function(month) {
                            return month.fullName == monthInput.content;
                        })[0]
                        .monthNum.toString();
                } else if (monthInput.format == "mmm") {
                    monthInput.content = DateFormatterEnglish.monthsList
                        .filter(function(month) {
                            return month.shortName == monthInput.content;
                        })[0]
                        .monthNum.toString();
                } else if (monthInput.format == "mm" || monthInput.format == "m") {
                    monthInput.content = (Number(monthInput.content) - 1).toString();
                } else {
                    throw new Error("Function parseDate() -> Invalid month format string received: " + monthInput.format);
                }
                // If input date has a suffix, remove it
                if (dayInput.format == "dddd" || dayInput.format == "ddd") {
                    dayInput.content = parseInt(dayInput.content).toString();
                } else if (dayInput.format != "dd" && dayInput.format != "d") {
                    throw new Error("Function parseDate() -> Invalid day format string received: " + dayInput.format);
                }
                if (this.isValidDate(Number(yearInput.content), Number(monthInput.content), Number(dayInput.content))) {
                    parsedDate.setFullYear(Number(yearInput.content));
                    parsedDate.setMonth(Number(monthInput.content));
                    parsedDate.setDate(Number(dayInput.content));
                }
                return parsedDate;
            };
            /**
             * Takes a Date object and a format string. Returns a formatted string for the provided date.
             * @param date - The Date object.
             * @param format - A string with the format of the inputted date string.
             */
            DateFormatterEnglish.prototype.formatDate = function(date, format) {
                var month = date.getMonth();
                var day = date.getDate();
                var year = date.getFullYear();
                format = format.toLowerCase();
                var formatParts = [{
                        format: "yyyy",
                        content: year.toString()
                    },
                    {
                        format: "yy",
                        content: year.toString().slice(2)
                    },
                    {
                        format: "mmmm",
                        content: this.getMonthName(month)
                    },
                    {
                        format: "mmm",
                        content: this.getMonthName(month, true)
                    },
                    {
                        format: "mm",
                        content: formatterlanguagejs.padWithZeroes(month + 1, 2)
                    },
                    {
                        format: "m",
                        content: (month + 1).toString()
                    },
                    {
                        format: "dddd",
                        content: formatterlanguagejs.padWithZeroes(day, 2) + this.getDateSuffix(day)
                    },
                    {
                        format: "ddd",
                        content: day.toString() + this.getDateSuffix(day)
                    },
                    {
                        format: "dd",
                        content: formatterlanguagejs.padWithZeroes(day, 2)
                    },
                    {
                        format: "d",
                        content: day.toString()
                    }
                ];
                // checking for valid year, month and day inputs in the formatting string
                var testingArr = [];
                var formatToArr = format.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                var _loop_1 = function(i) {
                    testingArr.push(formatParts.filter(function(entry) {
                        return entry.format == formatToArr[i];
                    }));
                };
                for (var i = 0; i < formatToArr.length; i++) {
                    _loop_1(i);
                }
                if (testingArr.length != 3) {
                    throw new Error("Function formatDate() -> Invalid format string received");
                }
                var completedParts = [];
                for (var i = 0; i < formatParts.length; i++) {
                    if (format.search(formatParts[i].format) !== -1 && completedParts.indexOf(formatParts[i].format[0]) == -1) {
                        format = format.replace(formatParts[i].format, formatParts[i].content);
                        completedParts.push(formatParts[i].format[0]);
                    }
                }
                return format;
            };
            DateFormatterEnglish.monthsList = [{
                    monthNum: 0,
                    fullName: "January",
                    shortName: "Jan",
                    days: 31
                },
                {
                    monthNum: 1,
                    fullName: "February",
                    shortName: "Feb",
                    days: 28
                },
                {
                    monthNum: 2,
                    fullName: "March",
                    shortName: "Mar",
                    days: 31
                },
                {
                    monthNum: 3,
                    fullName: "April",
                    shortName: "Apr",
                    days: 30
                },
                {
                    monthNum: 4,
                    fullName: "May",
                    shortName: "May",
                    days: 31
                },
                {
                    monthNum: 5,
                    fullName: "June",
                    shortName: "June",
                    days: 30
                },
                {
                    monthNum: 6,
                    fullName: "July",
                    shortName: "July",
                    days: 31
                },
                {
                    monthNum: 7,
                    fullName: "August",
                    shortName: "Aug",
                    days: 31
                },
                {
                    monthNum: 8,
                    fullName: "September",
                    shortName: "Sept",
                    days: 30
                },
                {
                    monthNum: 9,
                    fullName: "October",
                    shortName: "Oct",
                    days: 31
                },
                {
                    monthNum: 10,
                    fullName: "November",
                    shortName: "Nov",
                    days: 30
                },
                {
                    monthNum: 11,
                    fullName: "December",
                    shortName: "Dec",
                    days: 31
                }
            ];
            return DateFormatterEnglish;
        }());
        var DEFAULT_EXPORT = DateFormatterEnglish;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9kYXRlLWZvcm1hdHRpbmctZW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFpQixhQUFhLEVBQUUsTUFBTSx5QkFBeUIsQ0FBQztBQUV2RTtJQUFBO0lBa1FBLENBQUM7SUFsUEc7O09BRUc7SUFDSSxvQ0FBSyxHQUFaO1FBQ0ksT0FBTyxJQUFJLElBQUksRUFBRSxDQUFDO0lBQ3RCLENBQUM7SUFFRDs7OztPQUlHO0lBQ0ksMkNBQVksR0FBbkIsVUFBb0IsSUFBbUIsRUFBRSxJQUF5QztRQUF6QyxxQkFBQSxFQUFBLE9BQWUsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDLFdBQVcsRUFBRTtRQUM5RSxJQUFJLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxDQUFDLElBQUksR0FBRyxFQUFFLElBQUksSUFBSSxHQUFHLENBQUMsQ0FBQyxFQUFFO1lBQ3JELE1BQU0sSUFBSSxLQUFLLENBQUMsMkRBQTJELEdBQUcsSUFBSSxDQUFDLENBQUM7U0FDdkY7UUFFRCxJQUFNLFFBQVEsR0FBVyxPQUFPLElBQUksS0FBSyxRQUFRLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQzNFLElBQUksVUFBVSxHQUFHLEtBQUssQ0FBQztRQUV2QixJQUFJLE9BQU8sSUFBSSxLQUFLLFFBQVE7WUFBRSxJQUFJLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO2FBQ25ELElBQUksSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLElBQUksQ0FBQztZQUFFLElBQUksR0FBRyxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUM7UUFFM0UsSUFBSSxDQUFDLElBQUksR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksR0FBRyxHQUFHLElBQUksQ0FBQyxDQUFDLElBQUksSUFBSSxHQUFHLEdBQUcsSUFBSSxDQUFDLElBQUksSUFBSSxJQUFJLElBQUk7WUFBRSxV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RSxTQUFTLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7UUFDOUQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFO1FBQzlELEVBQUUsUUFBUSxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRTtRQUMvRCxFQUFFLFFBQVEsRUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLFdBQVcsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7UUFDbkUsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFO1FBQ2hFLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxRQUFRLEVBQUUsVUFBVSxFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRTtRQUNsRSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsUUFBUSxFQUFFLFVBQVUsRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7S0FDckUsQ0FBQztJQW9QTiwyQkFBQztDQWxRRCxBQWtRQyxJQUFBO2VBbFFvQixvQkFBb0IiLCJmaWxlIjoic3JjL2RhdGUtZm9ybWF0dGluZy1lbi5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERhdGVGb3JtYXR0ZXIsIHBhZFdpdGhaZXJvZXMgfSBmcm9tIFwiLi9mb3JtYXR0ZXItbGFuZ3VhZ2UuanNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIERhdGVGb3JtYXR0ZXJFbmdsaXNoIGltcGxlbWVudHMgRGF0ZUZvcm1hdHRlciB7XHJcbiAgICBwcml2YXRlIHN0YXRpYyBtb250aHNMaXN0ID0gW1xyXG4gICAgICAgIHsgbW9udGhOdW06IDAsIGZ1bGxOYW1lOiBcIkphbnVhcnlcIiwgc2hvcnROYW1lOiBcIkphblwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDEsIGZ1bGxOYW1lOiBcIkZlYnJ1YXJ5XCIsIHNob3J0TmFtZTogXCJGZWJcIiwgZGF5czogMjggfSxcclxuICAgICAgICB7IG1vbnRoTnVtOiAyLCBmdWxsTmFtZTogXCJNYXJjaFwiLCBzaG9ydE5hbWU6IFwiTWFyXCIsIGRheXM6IDMxIH0sXHJcbiAgICAgICAgeyBtb250aE51bTogMywgZnVsbE5hbWU6IFwiQXByaWxcIiwgc2hvcnROYW1lOiBcIkFwclwiLCBkYXlzOiAzMCB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDQsIGZ1bGxOYW1lOiBcIk1heVwiLCBzaG9ydE5hbWU6IFwiTWF5XCIsIGRheXM6IDMxIH0sXHJcbiAgICAgICAgeyBtb250aE51bTogNSwgZnVsbE5hbWU6IFwiSnVuZVwiLCBzaG9ydE5hbWU6IFwiSnVuZVwiLCBkYXlzOiAzMCB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDYsIGZ1bGxOYW1lOiBcIkp1bHlcIiwgc2hvcnROYW1lOiBcIkp1bHlcIiwgZGF5czogMzEgfSxcclxuICAgICAgICB7IG1vbnRoTnVtOiA3LCBmdWxsTmFtZTogXCJBdWd1c3RcIiwgc2hvcnROYW1lOiBcIkF1Z1wiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDgsIGZ1bGxOYW1lOiBcIlNlcHRlbWJlclwiLCBzaG9ydE5hbWU6IFwiU2VwdFwiLCBkYXlzOiAzMCB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDksIGZ1bGxOYW1lOiBcIk9jdG9iZXJcIiwgc2hvcnROYW1lOiBcIk9jdFwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDEwLCBmdWxsTmFtZTogXCJOb3ZlbWJlclwiLCBzaG9ydE5hbWU6IFwiTm92XCIsIGRheXM6IDMwIH0sXHJcbiAgICAgICAgeyBtb250aE51bTogMTEsIGZ1bGxOYW1lOiBcIkRlY2VtYmVyXCIsIHNob3J0TmFtZTogXCJEZWNcIiwgZGF5czogMzEgfSxcclxuICAgIF07XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBSZXR1cm5zIHRoZSBjdXJyZW50IGRhdGUuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyB0b2RheSgpOiBEYXRlIHtcclxuICAgICAgICByZXR1cm4gbmV3IERhdGUoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIFRha2VzIGEgbnVtYmVyICgwLTExKSBvciBEYXRlIG9iamVjdCBhbmQgcmV0dXJucyB0aGUgbnVtYmVyIG9mIGRheXMgaW4gdGhhdCBtb250aC4gQ2FuIGFjY291bnQgZm9yIGxlYXAgeWVhcnMuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBtb250aCwgZWl0aGVyIGEgRGF0ZSBvciB0aGUgbnVtYmVyIG9mIHRoZSBtb250aC5cclxuICAgICAqIEBwYXJhbSB5ZWFyIC0gVXNlZCB0byBjaGVjayBmb3IgbGVhcCB5ZWFycy4gRGVmYXVsdHMgdG8gdGhlIGN1cnJlbnQgeWVhciwgY2FuIGJlIG92ZXJyaWRlbiBieSB0aGUgaW5wdXQgb3IgYnkgdGhlIERhdGUgb2JqZWN0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZ2V0TW9udGhEYXlzKGRhdGU6IERhdGUgfCBudW1iZXIsIHllYXI6IG51bWJlciA9IHRoaXMudG9kYXkoKS5nZXRGdWxsWWVhcigpKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAodHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgJiYgKGRhdGUgPiAxMSB8fCBkYXRlIDwgMCkpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZ2V0TW9udGhEYXlzKCkgLT4gSW52YWxpZCBtb250aCB2YWx1ZSByZWNlaXZlZDogXCIgKyBkYXRlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IG1vbnRoTnVtOiBudW1iZXIgPSB0eXBlb2YgZGF0ZSA9PT0gXCJudW1iZXJcIiA/IGRhdGUgOiBkYXRlLmdldE1vbnRoKCk7XHJcbiAgICAgICAgbGV0IGlzTGVhcFllYXIgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBkYXRlID09PSBcIm9iamVjdFwiKSB5ZWFyID0gZGF0ZS5nZXRGdWxsWWVhcigpO1xyXG4gICAgICAgIGVsc2UgaWYgKHllYXIgPT0gdW5kZWZpbmVkIHx8IHllYXIgPT0gMCkgeWVhciA9IHRoaXMudG9kYXkoKS5nZXRGdWxsWWVhcigpO1xyXG5cclxuICAgICAgICBpZiAoKHllYXIgJSA0ID09IDAgJiYgeWVhciAlIDEwMCAhPSAwKSB8fCB5ZWFyICUgNDAwID09IDAgfHwgeWVhciA9PSAyMDAwKSBpc0xlYXBZZWFyID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgcmV0dXJuIG1vbnRoTnVtID09IDEgJiYgaXNMZWFwWWVhciA/IDI5IDogRGF0ZUZvcm1hdHRlckVuZ2xpc2gubW9udGhzTGlzdFttb250aE51bV0uZGF5cztcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIFRha2VzIGEgbnVtYmVyIGZvciB0aGUgeWVhciwgYSBudW1iZXIgZm9yIHRoZSBtb250aCwgYW5kIGEgbnVtYmVyIGZvciB0aGUgZGF5LiBSZXR1cm5zIHRydWUgaWYgdGhhdCBkYXRlIGlzIHZhbGlkLlxyXG4gICAgICogQHBhcmFtIHllYXIgLSBNdXN0IGJlIGEgNCBkaWdpdCBudW1iZXIuXHJcbiAgICAgKiBAcGFyYW0gbW9udGggLSBNdXN0IGJlIGZyb20gMC0xMS5cclxuICAgICAqIEBwYXJhbSBkYXkgLSBNdXN0IGJlIGdyZWF0ZXIgdGhhbiAwLCB1cHBlciBsaW1pdCBpcyBkZXRlcm1pbmVkIGJ5IHRoZSBtb250aCBpbnB1dHRlZC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGlzVmFsaWREYXRlKHllYXI6IG51bWJlciwgbW9udGg6IG51bWJlciwgZGF5OiBudW1iZXIpOiBib29sZWFuIHtcclxuICAgICAgICBpZiAoeWVhciA+PSAxMDAwICYmIHllYXIgPD0gOTk5OSkge1xyXG4gICAgICAgICAgICBpZiAobW9udGggPj0gMCAmJiBtb250aCA8PSAxMSkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGRheSA+PSAxICYmIGRheSA8PSB0aGlzLmdldE1vbnRoRGF5cyhtb250aCwgeWVhcikpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gaXNWYWxpZERhdGUoKSAtPiBJbnZhbGlkIGRheSByZWNlaXZlZDogXCIgKyBkYXkpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gaXNWYWxpZERhdGUoKSAtPiBJbnZhbGlkIG1vbnRoIHJlY2VpdmVkOiBcIiArIG1vbnRoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIGlzVmFsaWREYXRlKCkgLT4gSW52YWxpZCB5ZWFyIHJlY2VpdmVkOiBcIiArIHllYXIpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIFRha2VzIGEgbnVtYmVyICgwLTExKSBvciBhIERhdGUgb2JqZWN0LCBhbmQgcmV0dXJucyB0aGUgbmFtZSBvZiB0aGF0IG1vbnRoLlxyXG4gICAgICogU2VlIFtbYWN0aXZlTGFuZ3VhZ2VdXSBmb3IgbW9yZSBkZXRhaWxzLlxyXG4gICAgICogQHBhcmFtIGRhdGUgLSBUaGUgbW9udGgsIGVpdGhlciBhIERhdGUgb2JqZWN0IG9yIHRoZSBudW1iZXIgb2YgdGhlIG1vbnRoLlxyXG4gICAgICogQHBhcmFtIGFiYnJldmlhdGVkIC0gV2hldGhlciB0byByZXR1cm4gdGhlIGZ1bGwgbmFtZSBvZiB0aGUgbW9udGgsIG9yIHRoZSBzaG9ydGVuZWQgdmVyc2lvbi4gRGVmYXVsdHMgdG8gZmFsc2UuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBnZXRNb250aE5hbWUoZGF0ZTogRGF0ZSB8IG51bWJlciwgYWJicmV2aWF0ZWQgPSBmYWxzZSk6IHN0cmluZyB7XHJcbiAgICAgICAgaWYgKHR5cGVvZiBkYXRlID09PSBcIm51bWJlclwiICYmIChkYXRlID4gMTEgfHwgZGF0ZSA8IDApKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIGdldE1vbnRoTmFtZSgpIC0+IEludmFsaWQgbW9udGggdmFsdWUgcmVjZWl2ZWQ6IFwiICsgZGF0ZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBtb250aE51bTogbnVtYmVyID0gdHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgPyBkYXRlIDogZGF0ZS5nZXRNb250aCgpO1xyXG4gICAgICAgIGNvbnN0IG1vbnRoTmFtZTogc3RyaW5nID0gYWJicmV2aWF0ZWRcclxuICAgICAgICAgICAgPyBEYXRlRm9ybWF0dGVyRW5nbGlzaC5tb250aHNMaXN0W21vbnRoTnVtXS5zaG9ydE5hbWVcclxuICAgICAgICAgICAgOiBEYXRlRm9ybWF0dGVyRW5nbGlzaC5tb250aHNMaXN0W21vbnRoTnVtXS5mdWxsTmFtZTtcclxuICAgICAgICByZXR1cm4gbW9udGhOYW1lO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBudW1iZXIgKDEtMzEpIG9yIERhdGUgb2JqZWN0IGFuZCByZXR1cm5zIHRoZSBzdWZmaXggZm9yIHRoZSBkYXkuXHJcbiAgICAgKiBTZWUgW1thY3RpdmVMYW5ndWFnZV1dIGZvciBtb3JlIGRldGFpbHMuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBkYXksIGVpdGhlciBhIG51bWJlciBvciBhIERhdGUgb2JqZWN0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZ2V0RGF0ZVN1ZmZpeChkYXRlOiBEYXRlIHwgbnVtYmVyKTogc3RyaW5nIHtcclxuICAgICAgICBpZiAodHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgJiYgKGRhdGUgPiAzMSB8fCBkYXRlIDwgMCkpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZ2V0RGF0ZVN1ZmZpeCgpIC0+IEludmFsaWQgZGF0ZSB2YWx1ZSByZWNlaXZlZDogXCIgKyBkYXRlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGRhdGVOdW06IG51bWJlciA9IHR5cGVvZiBkYXRlID09PSBcIm51bWJlclwiID8gZGF0ZSA6IGRhdGUuZ2V0RGF0ZSgpO1xyXG4gICAgICAgIGxldCBkYXRlU3VmZml4OiBzdHJpbmc7XHJcblxyXG4gICAgICAgIGlmIChkYXRlTnVtICUgMTAgPT0gMSAmJiBkYXRlTnVtICE9IDExKSB7XHJcbiAgICAgICAgICAgIGRhdGVTdWZmaXggPSBcInN0XCI7XHJcbiAgICAgICAgfSBlbHNlIGlmIChkYXRlTnVtICUgMTAgPT0gMiAmJiBkYXRlTnVtICE9IDEyKSB7XHJcbiAgICAgICAgICAgIGRhdGVTdWZmaXggPSBcIm5kXCI7XHJcbiAgICAgICAgfSBlbHNlIGlmIChkYXRlTnVtICUgMTAgPT0gMyAmJiBkYXRlTnVtICE9IDEzKSB7XHJcbiAgICAgICAgICAgIGRhdGVTdWZmaXggPSBcInJkXCI7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgZGF0ZVN1ZmZpeCA9IFwidGhcIjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBkYXRlU3VmZml4O1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBkYXRlIHN0cmluZyBhbmQgYSBzdHJpbmcgZm9yIHRoZSBmb3JtYXQgb2YgdGhhdCBkYXRlIHN0cmluZy4gUmV0dXJucyBhIERhdGUgb2JqZWN0IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGlucHV0XHJcbiAgICAgKiBAcGFyYW0gc3RyIC0gVGhlIGlucHV0dGVkIHN0cmluZyBmb3IgdGhlIGRhdGUuXHJcbiAgICAgKiBAcGFyYW0gZm9ybWF0IC0gQSBzdHJpbmcgd2l0aCB0aGUgZm9ybWF0IG9mIHRoZSBpbnB1dHRlZCBkYXRlIHN0cmluZy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIHBhcnNlRGF0ZShzdHI6IHN0cmluZywgZm9ybWF0OiBzdHJpbmcpOiBEYXRlIHtcclxuICAgICAgICBjb25zdCBwYXJzZWREYXRlID0gbmV3IERhdGUoKTtcclxuICAgICAgICBmb3JtYXQgPSBmb3JtYXQudG9Mb3dlckNhc2UoKTtcclxuXHJcbiAgICAgICAgY29uc3QgbW9udGhJbnB1dCA9IHsgZm9ybWF0OiBcIlwiLCBjb250ZW50OiBcIlwiIH07XHJcbiAgICAgICAgY29uc3QgeWVhcklucHV0ID0geyBmb3JtYXQ6IFwiXCIsIGNvbnRlbnQ6IFwiXCIgfTtcclxuICAgICAgICBjb25zdCBkYXlJbnB1dCA9IHsgZm9ybWF0OiBcIlwiLCBjb250ZW50OiBcIlwiIH07XHJcbiAgICAgICAgY29uc3QgZm9ybWF0UGFydHMgPSBbXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcInl5eXlcIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJ5eVwiIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcIm1tbW1cIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbW1cIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbVwiIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcIm1cIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJkZGRkXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRkXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRcIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJkXCIgfSxcclxuICAgICAgICBdO1xyXG5cclxuICAgICAgICBjb25zdCBzdHJUb0Fycjogc3RyaW5nW10gPSBzdHIuc3BsaXQoL1xccyosXFxzKnxcXHMqXFwvXFxzKnxcXHMqLVxccyp8XFxzKy8pO1xyXG4gICAgICAgIGNvbnN0IGZvcm1hdFRvQXJyOiBzdHJpbmdbXSA9IGZvcm1hdC5zcGxpdCgvXFxzKixcXHMqfFxccypcXC9cXHMqfFxccyotXFxzKnxcXHMrLyk7XHJcblxyXG4gICAgICAgIGlmIChzdHJUb0Fyci5sZW5ndGggIT0gMykge1xyXG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGdW5jdGlvbiBwYXJzZURhdGUoKSAtPiBJbnZhbGlkIGRhdGUgc3RyaW5nIHJlY2VpdmVkOiBcIiArIHN0cik7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmIChmb3JtYXRUb0Fyci5sZW5ndGggIT0gMykge1xyXG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGdW5jdGlvbiBwYXJzZURhdGUoKSAtPiBJbnZhbGlkIGZvcm1hdCBzdHJpbmcgcmVjZWl2ZWQ6IFwiICsgZm9ybWF0KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZm9ybWF0UGFydHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgaWYgKGZvcm1hdFRvQXJyLmluZGV4T2YoZm9ybWF0UGFydHNbaV0uZm9ybWF0KSAhPSAtMSkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaW5kZXggPSBmb3JtYXRUb0Fyci5pbmRleE9mKGZvcm1hdFBhcnRzW2ldLmZvcm1hdCk7XHJcbiAgICAgICAgICAgICAgICBpZiAoZm9ybWF0UGFydHNbaV0uZm9ybWF0WzBdID09PSBcInlcIikge1xyXG4gICAgICAgICAgICAgICAgICAgIHllYXJJbnB1dC5mb3JtYXQgPSBmb3JtYXRUb0FycltpbmRleF07XHJcbiAgICAgICAgICAgICAgICAgICAgeWVhcklucHV0LmNvbnRlbnQgPSBzdHJUb0FycltpbmRleF07XHJcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGZvcm1hdFBhcnRzW2ldLmZvcm1hdFswXSA9PT0gXCJtXCIpIHtcclxuICAgICAgICAgICAgICAgICAgICBtb250aElucHV0LmZvcm1hdCA9IGZvcm1hdFRvQXJyW2luZGV4XTtcclxuICAgICAgICAgICAgICAgICAgICBtb250aElucHV0LmNvbnRlbnQgPSBzdHJUb0FycltpbmRleF07XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIGRheUlucHV0LmZvcm1hdCA9IGZvcm1hdFRvQXJyW2luZGV4XTtcclxuICAgICAgICAgICAgICAgICAgICBkYXlJbnB1dC5jb250ZW50ID0gc3RyVG9BcnJbaW5kZXhdO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBJZiBpbnB1dCB5ZWFyIGlzIDIgZGlnaXRzLCBzZWxlY3RzIHRoZSBjbG9zZXN0IHllYXIgdG8gdGhlIGN1cnJlbnQgeWVhclxyXG4gICAgICAgIGlmICh5ZWFySW5wdXQuZm9ybWF0ID09PSBcInl5XCIgJiYgeWVhcklucHV0LmNvbnRlbnQubGVuZ3RoID09PSAyKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRZZWFyID0gdGhpcy50b2RheSgpLmdldEZ1bGxZZWFyKCk7XHJcbiAgICAgICAgICAgIGNvbnN0IGZ1dHVyZVllYXIgPSBOdW1iZXIoXCIyMFwiICsgeWVhcklucHV0LmNvbnRlbnQpO1xyXG4gICAgICAgICAgICBjb25zdCBwYXN0WWVhciA9IE51bWJlcihcIjE5XCIgKyB5ZWFySW5wdXQuY29udGVudCk7XHJcbiAgICAgICAgICAgIHllYXJJbnB1dC5jb250ZW50ID0gKE1hdGguYWJzKGN1cnJlbnRZZWFyIC0gZnV0dXJlWWVhcikgPCBNYXRoLmFicyhjdXJyZW50WWVhciAtIHBhc3RZZWFyKVxyXG4gICAgICAgICAgICAgICAgPyBmdXR1cmVZZWFyXHJcbiAgICAgICAgICAgICAgICA6IHBhc3RZZWFyXHJcbiAgICAgICAgICAgICkudG9TdHJpbmcoKTtcclxuICAgICAgICB9IGVsc2UgaWYgKHllYXJJbnB1dC5mb3JtYXQgIT09IFwieXl5eVwiKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIHBhcnNlRGF0ZSgpIC0+IEludmFsaWQgeWVhciBmb3JtYXQgc3RyaW5nIHJlY2VpdmVkOiBcIiArIHllYXJJbnB1dC5mb3JtYXQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gRmluZCB0aGUgbnVtZXJpYyB2YWx1ZSBvZiBhIG1vbnRoIGdpdmVuIHRoZSBuYW1lIG9mIHRoZSBtb250aCAoZWl0aGVyIGZ1bGwgb3IgYWJicmV2aWF0ZWQpXHJcbiAgICAgICAgaWYgKG1vbnRoSW5wdXQuZm9ybWF0ID09IFwibW1tbVwiKSB7XHJcbiAgICAgICAgICAgIG1vbnRoSW5wdXQuY29udGVudCA9IERhdGVGb3JtYXR0ZXJFbmdsaXNoLm1vbnRoc0xpc3RcclxuICAgICAgICAgICAgICAgIC5maWx0ZXIobW9udGggPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBtb250aC5mdWxsTmFtZSA9PSBtb250aElucHV0LmNvbnRlbnQ7XHJcbiAgICAgICAgICAgICAgICB9KVswXVxyXG4gICAgICAgICAgICAgICAgLm1vbnRoTnVtLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChtb250aElucHV0LmZvcm1hdCA9PSBcIm1tbVwiKSB7XHJcbiAgICAgICAgICAgIG1vbnRoSW5wdXQuY29udGVudCA9IERhdGVGb3JtYXR0ZXJFbmdsaXNoLm1vbnRoc0xpc3RcclxuICAgICAgICAgICAgICAgIC5maWx0ZXIobW9udGggPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBtb250aC5zaG9ydE5hbWUgPT0gbW9udGhJbnB1dC5jb250ZW50O1xyXG4gICAgICAgICAgICAgICAgfSlbMF1cclxuICAgICAgICAgICAgICAgIC5tb250aE51bS50b1N0cmluZygpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAobW9udGhJbnB1dC5mb3JtYXQgPT0gXCJtbVwiIHx8IG1vbnRoSW5wdXQuZm9ybWF0ID09IFwibVwiKSB7XHJcbiAgICAgICAgICAgIG1vbnRoSW5wdXQuY29udGVudCA9IChOdW1iZXIobW9udGhJbnB1dC5jb250ZW50KSAtIDEpLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gcGFyc2VEYXRlKCkgLT4gSW52YWxpZCBtb250aCBmb3JtYXQgc3RyaW5nIHJlY2VpdmVkOiBcIiArIG1vbnRoSW5wdXQuZm9ybWF0KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIElmIGlucHV0IGRhdGUgaGFzIGEgc3VmZml4LCByZW1vdmUgaXRcclxuICAgICAgICBpZiAoZGF5SW5wdXQuZm9ybWF0ID09IFwiZGRkZFwiIHx8IGRheUlucHV0LmZvcm1hdCA9PSBcImRkZFwiKSB7XHJcbiAgICAgICAgICAgIGRheUlucHV0LmNvbnRlbnQgPSBwYXJzZUludChkYXlJbnB1dC5jb250ZW50KS50b1N0cmluZygpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoZGF5SW5wdXQuZm9ybWF0ICE9IFwiZGRcIiAmJiBkYXlJbnB1dC5mb3JtYXQgIT0gXCJkXCIpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gcGFyc2VEYXRlKCkgLT4gSW52YWxpZCBkYXkgZm9ybWF0IHN0cmluZyByZWNlaXZlZDogXCIgKyBkYXlJbnB1dC5mb3JtYXQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuaXNWYWxpZERhdGUoTnVtYmVyKHllYXJJbnB1dC5jb250ZW50KSwgTnVtYmVyKG1vbnRoSW5wdXQuY29udGVudCksIE51bWJlcihkYXlJbnB1dC5jb250ZW50KSkpIHtcclxuICAgICAgICAgICAgcGFyc2VkRGF0ZS5zZXRGdWxsWWVhcihOdW1iZXIoeWVhcklucHV0LmNvbnRlbnQpKTtcclxuICAgICAgICAgICAgcGFyc2VkRGF0ZS5zZXRNb250aChOdW1iZXIobW9udGhJbnB1dC5jb250ZW50KSk7XHJcbiAgICAgICAgICAgIHBhcnNlZERhdGUuc2V0RGF0ZShOdW1iZXIoZGF5SW5wdXQuY29udGVudCkpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIHBhcnNlZERhdGU7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBUYWtlcyBhIERhdGUgb2JqZWN0IGFuZCBhIGZvcm1hdCBzdHJpbmcuIFJldHVybnMgYSBmb3JtYXR0ZWQgc3RyaW5nIGZvciB0aGUgcHJvdmlkZWQgZGF0ZS5cclxuICAgICAqIEBwYXJhbSBkYXRlIC0gVGhlIERhdGUgb2JqZWN0LlxyXG4gICAgICogQHBhcmFtIGZvcm1hdCAtIEEgc3RyaW5nIHdpdGggdGhlIGZvcm1hdCBvZiB0aGUgaW5wdXR0ZWQgZGF0ZSBzdHJpbmcuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBmb3JtYXREYXRlKGRhdGU6IERhdGUsIGZvcm1hdDogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgICAgICBjb25zdCBtb250aDogbnVtYmVyID0gZGF0ZS5nZXRNb250aCgpO1xyXG4gICAgICAgIGNvbnN0IGRheTogbnVtYmVyID0gZGF0ZS5nZXREYXRlKCk7XHJcbiAgICAgICAgY29uc3QgeWVhcjogbnVtYmVyID0gZGF0ZS5nZXRGdWxsWWVhcigpO1xyXG5cclxuICAgICAgICBmb3JtYXQgPSBmb3JtYXQudG9Mb3dlckNhc2UoKTtcclxuXHJcbiAgICAgICAgY29uc3QgZm9ybWF0UGFydHMgPSBbXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcInl5eXlcIiwgY29udGVudDogeWVhci50b1N0cmluZygpIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcInl5XCIsIGNvbnRlbnQ6IHllYXIudG9TdHJpbmcoKS5zbGljZSgyKSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbW1tXCIsIGNvbnRlbnQ6IHRoaXMuZ2V0TW9udGhOYW1lKG1vbnRoKSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbW1cIiwgY29udGVudDogdGhpcy5nZXRNb250aE5hbWUobW9udGgsIHRydWUpIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcIm1tXCIsIGNvbnRlbnQ6IHBhZFdpdGhaZXJvZXMobW9udGggKyAxLCAyKSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtXCIsIGNvbnRlbnQ6IChtb250aCArIDEpLnRvU3RyaW5nKCkgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRkZFwiLCBjb250ZW50OiBwYWRXaXRoWmVyb2VzKGRheSwgMikgKyB0aGlzLmdldERhdGVTdWZmaXgoZGF5KSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJkZGRcIiwgY29udGVudDogZGF5LnRvU3RyaW5nKCkgKyB0aGlzLmdldERhdGVTdWZmaXgoZGF5KSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJkZFwiLCBjb250ZW50OiBwYWRXaXRoWmVyb2VzKGRheSwgMikgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZFwiLCBjb250ZW50OiBkYXkudG9TdHJpbmcoKSB9LFxyXG4gICAgICAgIF07XHJcblxyXG4gICAgICAgIC8vIGNoZWNraW5nIGZvciB2YWxpZCB5ZWFyLCBtb250aCBhbmQgZGF5IGlucHV0cyBpbiB0aGUgZm9ybWF0dGluZyBzdHJpbmdcclxuICAgICAgICBjb25zdCB0ZXN0aW5nQXJyID0gW107XHJcbiAgICAgICAgY29uc3QgZm9ybWF0VG9BcnI6IHN0cmluZ1tdID0gZm9ybWF0LnNwbGl0KC9cXHMqLFxccyp8XFxzKlxcL1xccyp8XFxzKi1cXHMqfFxccysvKTtcclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZvcm1hdFRvQXJyLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIHRlc3RpbmdBcnIucHVzaChcclxuICAgICAgICAgICAgICAgIGZvcm1hdFBhcnRzLmZpbHRlcihmdW5jdGlvbihlbnRyeSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBlbnRyeS5mb3JtYXQgPT0gZm9ybWF0VG9BcnJbaV07XHJcbiAgICAgICAgICAgICAgICB9KSxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRlc3RpbmdBcnIubGVuZ3RoICE9IDMpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZm9ybWF0RGF0ZSgpIC0+IEludmFsaWQgZm9ybWF0IHN0cmluZyByZWNlaXZlZFwiKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGNvbXBsZXRlZFBhcnRzOiBzdHJpbmdbXSA9IFtdO1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZm9ybWF0UGFydHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgaWYgKGZvcm1hdC5zZWFyY2goZm9ybWF0UGFydHNbaV0uZm9ybWF0KSAhPT0gLTEgJiYgY29tcGxldGVkUGFydHMuaW5kZXhPZihmb3JtYXRQYXJ0c1tpXS5mb3JtYXRbMF0pID09IC0xKSB7XHJcbiAgICAgICAgICAgICAgICBmb3JtYXQgPSBmb3JtYXQucmVwbGFjZShmb3JtYXRQYXJ0c1tpXS5mb3JtYXQsIGZvcm1hdFBhcnRzW2ldLmNvbnRlbnQpO1xyXG4gICAgICAgICAgICAgICAgY29tcGxldGVkUGFydHMucHVzaChmb3JtYXRQYXJ0c1tpXS5mb3JtYXRbMF0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gZm9ybWF0O1xyXG4gICAgfVxyXG59XHJcbiJdfQ==

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    defineAmd("@rmlibrary/html-pdf/src/base/jspdf-a11y.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var jsPDF = require("jspdf");

        function hasOwnProperty(obj, propName) {
            return Object.prototype.hasOwnProperty.call(obj, propName);
        }

        jsPDF = "default" in jsPDF ? jsPDF["default"] : jsPDF;

        function getValueOutput(v) {
            if (Array.isArray(v)) {
                return "[" + v.map(getValueOutput).join(" ") + "]";
            }
            if (typeof v === "object" && v) {
                return getDictOutput(v);
            }
            if (typeof v === "string") {
                return v;
            }
            if (typeof v === "boolean") {
                return v ? "true" : "false";
            }
            if (typeof v === "number") {
                v = v.toString();
                if (!/^[+-]?(\d*\.)?\d+$/.test(v)) {
                    throw new Error("TaggingPlugin: Invalid PDF Number - " + v);
                }
                return v;
            }
            throw new Error("TaggingPlugin: Invalid PDF value - " + v.toString());
        }

        function getDictOutput(obj) {
            var out = [],
                v;
            for (var key in obj) {
                if (hasOwnProperty(obj, key) && key.indexOf("_") !== 0) {
                    v = obj[key];
                    out.push("/" + key + " " + getValueOutput(v));
                }
            }
            return "<< " + out.join(" ") + " >>";
        }

        var jsPDFAPI = jsPDF.API;

        var getTagging = function() {
            var tagging = this.internal.collections.tagging;

            if (!tagging) {
                this.internal.collections.tagging = tagging = {
                    root: {
                        Type: "/StructElem",
                        S: "/Document",
                        K: []
                    },
                    parentTree: [],
                    inMarkedContent: false,
                    pageAnnotations: []
                };

                tagging.current = tagging.root;
            }

            return tagging;
        };

        function fixPageReferences(node) {
            if (node._pageContext) {
                node.Pg = node._pageContext.objId + " 0 R";
            }
            if (Array.isArray(node.K)) {
                node.K.forEach(fixPageReferences);
            }
        }

        var putStructTreeRoot = function() {
            var obj = this.internal.newAdditionalObject();
            var tagging = getTagging.call(this);

            fixPageReferences(tagging.root);

            var K = generateStructTreeNode.call(this, tagging.root, obj.objId);
            var ret = {
                Type: "/StructTreeRoot",
                K: K + " 0 R",
                ParentTree: {
                    Nums: tagging.parentTree
                        .map(function(e) {
                            if (Array.isArray(e)) {
                                return e.map(function(e) {
                                    return e._objNum + " 0 R";
                                });
                            } else {
                                return e._objNum + " 0 R";
                            }
                        })
                        .reduce(function(ret, e, i) {
                            return ret.concat([i, e]);
                        }, [])
                },
                ParentTreeNextKey: tagging.parentTree.length
            };

            obj.content = getDictOutput(ret);

            return obj.objId;
        };

        var generateStructTreeNode = function(node, parentNumber) {
            var that = this;
            var savedNode = node;
            var obj = this.internal.newAdditionalObject();

            node._objNum = obj.objId;

            node = {};
            for (var i in savedNode) {
                if (hasOwnProperty(savedNode, i)) {
                    node[i] = savedNode[i];
                }
            }

            node.Type = "/StructElem";
            node.P = parentNumber + " 0 R";

            node.K = node.K.map(function(c) {
                if (typeof c === "number" || c._objr) {
                    return c;
                }
                return generateStructTreeNode.call(that, c, obj.objId) + " 0 R";
            });

            obj.content = getDictOutput(node);

            return obj.objId;
        };

        jsPDFAPI.structElem = function(options, fn) {
            // Required:
            // - options.type - (S) subtype
            //
            // Optional:
            // - options.attr - (A) attributes
            // - options.title - (T) title
            // - options.lang - (Lang) language
            // - options.alt - (Alt) Alt text (image)
            // - options.expanded - (E) Expanded Abbreviation
            // - options.actualText - (ActualText) replacement text

            // Automatically generate
            // P - Parent
            // Pg - Page
            // K - children

            if (typeof options === "string") {
                options = {
                    type: options
                };
            }
            if (typeof options !== "object" || !options) {
                throw new TypeError("TaggingPlugin: options must be an object");
            }
            if (typeof options.type !== "string") {
                throw new TypeError("TaggingPlugin: options.S must be a string");
            }

            var tagging = getTagging.call(this);
            var currentNode = tagging.current;

            var pageInfo = this.internal.getCurrentPageInfo();

            var newNode = {
                S: "/" + options.type
            };

            // TODO: attributes
            if (typeof options.title === "string") {
                newNode.T = "(" + this.internal.pdfEscape(options.title) + ")";
            }
            if (typeof options.lang === "string") {
                newNode.Lang = "(" + this.internal.pdfEscape(options.lang) + ")";
            }
            if (typeof options.alt === "string") {
                newNode.Alt = "(" + this.internal.pdfEscape(options.alt) + ")";
            }
            if (typeof options.expanded === "string") {
                newNode.E = "(" + this.internal.pdfEscape(options.expanded) + ")";
            }
            if (typeof options.actualText === "string") {
                newNode.ActualText = "(" + this.internal.pdfEscape(options.actualText) + ")";
            }
            if (typeof options.attr === "object") {
                newNode.A = options.attr;
            }

            newNode.K = [];
            newNode._pageContext = pageInfo.pageContext;
            // newNode.Pg = pageInfo.objId + " 0 R";

            currentNode.K.push(newNode);
            tagging.current = newNode;

            if (typeof fn === "function") {
                fn();
            }

            tagging.current = currentNode;

            return this;
        };

        jsPDFAPI.markedContent = function(type, fn) {
            if (typeof type === "function") {
                fn = type;
                type = "Span";
            }

            var tagging = getTagging.call(this);
            if (tagging.inMarkedContent) {
                throw new Error("TaggingPlugin: Cannot call markedContent inside of markedContent.");
            }
            tagging.inMarkedContent = true;

            var pageInfo = this.internal.getCurrentPageInfo();
            var newId = pageInfo.pageContext.mcidParentTree.length;

            this.internal.out("/" + type + " << /MCID " + newId + " >> BDC");

            if (typeof fn === "function") {
                fn();
            }

            this.internal.out("EMC");

            tagging.inMarkedContent = false;
            var currentNode = tagging.current;
            pageInfo.pageContext.mcidParentTree.push(currentNode);
            currentNode.K.push(newId);

            return this;
        };

        function f2(number) {
            return number.toFixed(2);
        }

        jsPDFAPI.convertBBox = function(x, y, w, h) {
            var pageHeight = this.internal.pageSize.height;

            if (typeof pageHeight === "function") {
                pageHeight = this.internal.pageSize.height();
            }

            var k = this.internal.scaleFactor;
            return [f2(x * k), f2(pageHeight - (y + h) * k), f2((x + w) * k), f2((pageHeight - y) * k)];
        };

        jsPDFAPI.artifact = function(fn) {
            this.internal.out("/Artifact BMC");

            if (typeof fn === "function") {
                fn();
            }

            this.internal.out("EMC");

            return this;
        };
        jsPDFAPI.artifactWithProperties = function(properties, fn) {
            this.internal.out("/Artifact << ");
            if (properties.type) {
                this.internal.out("/Type/" + properties.type + " ");
            }
            if (properties.subtype) {
                this.internal.out("/Subtype/" + properties.subtype + " ");
            }
            this.internal.out(" >> BDC");

            if (typeof fn === "function") {
                fn();
            }

            this.internal.out("EMC");

            return this;
        };

        jsPDFAPI.a11yLink = function(x, y, w, h, options) {
            var tagging = getTagging.call(this);
            var pageInfo = this.internal.getCurrentPageInfo();
            var annotArray = tagging.pageAnnotations[pageInfo.pageNumber];
            var ref = {
                _objr: true,
                Type: "/OBJR",
                Pg: pageInfo.objId + " 0 R",
                Obj: null,
                _pageContext: pageInfo.pageContext
            };
            var currentNode = tagging.current;

            currentNode.K.push(ref);

            annotArray.push({
                type: "link",
                x: x,
                y: y,
                w: w,
                h: h,
                options: options,
                ref: ref,
                structParent: currentNode
            });
        };

        function putA11yAnnotations(pageInfo) {
            var tagging = getTagging.call(this);
            var annotArray = tagging.pageAnnotations[pageInfo.pageNumber];
            var that = this;

            if (annotArray.length < 1) {
                return;
            }

            var objs = [];
            annotArray.forEach(function(annot) {
                var outObj = null;
                var parentTreeIdx = tagging.parentTree.length;
                if (annot.type === "link") {
                    outObj = {
                        Type: "/Annot",
                        Subtype: "/Link",
                        Rect: that.convertBBox(annot.x, annot.y, annot.w, annot.h),
                        Border: [0, 0, 0],
                        StructParent: parentTreeIdx,
                        //Contents: "(" + that.internal.pdfEscape(annot.options.alt) + ")",
                        A: {
                            S: "/URI",
                            URI: "(" + that.internal.pdfEscape(annot.options.url) + ")"
                        }
                    };
                }

                var obj = that.internal.newAdditionalObject();
                annot.ref.Obj = obj.objId + " 0 R";
                obj.content = getDictOutput(outObj);
                objs.push(obj.objId + " 0 R");
                tagging.parentTree.push(annot.structParent);
            });
            this.internal.out("/Annots [" + objs.join(" ") + "]");
        }

        jsPDF.API.events.push([
            "addPage",
            function(info) {
                var tagging = getTagging.call(this);
                var pageInfo = this.internal.getPageInfo(info.pageNumber);
                pageInfo.pageContext.mcidParentTree = [];
                pageInfo.pageContext.structParents = tagging.parentTree.length;
                tagging.pageAnnotations[info.pageNumber] = [];
                tagging.parentTree.push(pageInfo.pageContext.mcidParentTree);

                // Need to add artifact around stuff that's already there
                var pageContent = this.internal.pages[info.pageNumber];
                pageContent.unshift("/Artifact BMC");
                pageContent.push("EMC");
            }
        ]);

        jsPDFAPI.events.push([
            "putPage",
            function(info) {
                var pageInfo = this.internal.getPageInfo(info.pageNumber);

                putA11yAnnotations.call(this, info);

                this.internal.out("/StructParents " + pageInfo.pageContext.structParents);
                this.internal.out("/Tabs /S");
            }
        ]);

        jsPDFAPI.events.push([
            "putAdditionalObjects",
            function() {
                var tagging = getTagging.call(this);

                tagging.structTreeRootNumber = putStructTreeRoot.call(this);
                tagging.metaDataNumber = putMetaData.call(this);
            }
        ]);
        jsPDFAPI.events.push([
            "putCatalog",
            function() {
                var tagging = getTagging.call(this);

                this.internal.out("/StructTreeRoot " + tagging.structTreeRootNumber + " 0 R");
                this.internal.out("/Lang (en-CA)");
                this.internal.out("/MarkInfo <</Marked true>>");
                this.internal.out(
                    "/ViewerPreferences <</CenterWindow false /DisplayDocTitle true /FitWindow false /HideMenubar false /HideToolbar false /HideWindowUI false>>"
                );

                if (tagging.metaDataNumber) {
                    this.internal.out("/Metadata " + tagging.metaDataNumber + " 0 R");
                }
            }
        ]);

        var entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;"
        };

        function escapeXml(str) {
            return str
                .split("")
                .map(function(c) {
                    if (entities[c]) {
                        return entities[c];
                    }
                    var code = c.charCodeAt(0);
                    if (code > 127) {
                        return "&#" + code + ";";
                    }
                    return c;
                })
                .join("");
        }

        var putMetaData = function() {
            var tagging = getTagging.call(this);
            var metaData = tagging.metaData;

            if (!metaData) {
                return;
            }

            var dateStr = new Date().toISOString();

            var streamContent = [
                '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
                '   <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
                '      <rdf:Description rdf:about=""',
                '            xmlns:dc="http://purl.org/dc/elements/1.1/"',
                '            xmlns:xmp="http://ns.adobe.com/xap/1.0/"',
                '            xmlns:pdf="http://ns.adobe.com/pdf/1.3/"',
                '            xmlns:xmpMM="http://ns.adobe.com/xap/1.0/mm/"',
                '            xmlns:pdfuaid="http://www.aiim.org/pdfua/ns/id/">',
                "         <dc:format>application/pdf</dc:format>",
                "         <dc:title>",
                "            <rdf:Alt>",
                '               <rdf:li xml:lang="x-default">' + escapeXml(metaData.title) + "</rdf:li>",
                "            </rdf:Alt>",
                "         </dc:title>",
                "         <xmp:CreateDate>" + dateStr + "</xmp:CreateDate>",
                "         <xmp:ModifyDate>" + dateStr + "</xmp:ModifyDate>",
                "         <xmp:MetadataDate>" + dateStr + "</xmp:MetadataDate>",
                "         <pdfuaid:part>1</pdfuaid:part>",
                "      </rdf:Description>",
                "   </rdf:RDF>",
                "</x:xmpmeta>"
            ].join("\n");

            var objContent = [
                "<< /Type /Metadata /Subtype /XML /Length " + streamContent.length + " >>",
                "stream",
                streamContent,
                "endstream"
            ].join("\n");

            var obj = this.internal.newAdditionalObject();
            obj.content = objContent;

            return obj.objId;
        };

        jsPDFAPI.a11yMetadata = function(title) {
            var tagging = getTagging.call(this);
            tagging.metaData = {
                title: title
            };
        };
        /*
        var jsPDFAPI$1 = jsPDF.API;

        var ttfFonts = [];
        var ttfFontMap = {};

        // non-deep clone (we don't need deep)
        function cloneObj(obj) {
            var key,
                ret = {};
            for (key in obj) {
                if (hasOwnProperty(obj, key)) {
                    ret[key] = obj[key];
                }
            }
            return ret;
        }

        // Adds the font to the proper structure for the given jspdf instance
        function addFontToInst(fd, font) {
            var fontKey, newFont;
            fontKey = "F" + (Object.keys(fd.fonts).length + 1).toString(10);
            newFont = cloneObj(font);
            newFont.id = fontKey;
            fd.fonts[fontKey] = newFont;
            var fontNameLower = newFont.fontName.toLowerCase();
            if (!fd.dictionary[newFont.fontName]) {
                fd.dictionary[newFont.fontName] = {};
            }
            if (!fd.dictionary[fontNameLower]) {
                fd.dictionary[fontNameLower] = {};
            }
            fd.dictionary[newFont.fontName][newFont.fontStyle] = fontKey;
            fd.dictionary[fontNameLower][newFont.fontStyle] = fontKey;
        }

        // Register a new font
        function addTTFFont(postScriptName, fontName, fontStyle, ttfInfo) {
            var newFont;
            if (!hasOwnProperty(ttfFontMap, fontName)) {
                ttfFontMap[fontName] = {};
            }
            newFont = {
                PostScriptName: postScriptName,
                fontName: fontName,
                fontStyle: fontStyle,
                encoding: ttfInfo.font.encoding,
                nonstandard: true,
                metadata: ttfInfo.metadata
            };
            newFont.metadata.ttfInfo = ttfInfo;

            ttfFonts.push(newFont);
            ttfFontMap[fontName][fontStyle] = newFont;
        }

        // Register already added fonts (when jsPDF object created)
        function addFonts(fd) {
            this.originalFonts = Object.keys(fd.fonts);

            var i;
            for (i = 0; i < ttfFonts.length; i += 1) {
                addFontToInst.call(this, fd, ttfFonts[i]);
            }

            this.internal.fonts = fd.fonts;
        }

        function getWidths(font) {
            var first = 32,
                last = 0,
                origWidths = font.metadata.Unicode.widths,
                widths = [],
                i;

            for (i in origWidths) {
                i = parseInt(i);
                if (i && i > last) {
                    last = i;
                }
            }

            last = Math.min(255, last);

            for (i = first; i <= last; i += 1) {
                widths.push(origWidths[i] ? origWidths[i] : origWidths[0]);
            }

            return {
                first: first,
                last: last,
                widths: widths
            };
        }

        var putFont = function(font, docFont) {
            var streamFilters = [],
                i,
                widths = getWidths(font),
                ttfInfo = font.metadata.ttfInfo,
                streamData = ttfInfo.stream.stream;

            if (ttfInfo.stream.filter) {
                for (i = 0; i < ttfInfo.stream.filter.length; i += 1) {
                    streamFilters.push("/" + ttfInfo.stream.filter[i]);
                }
            }

            var streamObj = this.internal.newAdditionalObject();
            var streamDict = ttfInfo.stream.dict;
            streamObj.content = [getDictOutput(streamDict), "stream", streamData, "endstream"].join("\n");

            var descriptorObj = this.internal.newAdditionalObject();
            var descriptor = cloneObj(ttfInfo.descriptor);
            descriptor.FontFile2 = streamObj.objId + " 0 R";
            descriptorObj.content = getDictOutput(descriptor);

            var docFontObj = this.internal.newAdditionalObject();
            docFont.objectNumber = font.objectNumber = docFontObj.objId;
            var docFontContent = {
                BaseFont: "/" + font.PostScriptName,
                Type: "/Font",
                Subtype: "/TrueType",
                FontDescriptor: descriptorObj.objId + " 0 R",
                FirstChar: widths.first,
                LastChar: widths.last,
                Widths: widths.widths
            };
            if (typeof font.encoding === "string") {
                docFontContent.Encoding = "/" + font.encoding;
            }
            docFontObj.content = getDictOutput(docFontContent);
        };

        function getDocFont(doc, font) {
            var fontKey,
                docFonts = doc.internal.fonts;
            for (fontKey in docFonts) {
                if (hasOwnProperty(docFonts, fontKey)) {
                    if (docFonts[fontKey].fontName === font.fontName && docFonts[fontKey].fontStyle === font.fontStyle) {
                        return docFonts[fontKey];
                    }
                }
            }
        }

        function putFonts() {
            var i;
            for (i = 0; i < ttfFonts.length; i += 1) {
                putFont.call(this, ttfFonts[i], getDocFont(this, ttfFonts[i]));
            }
        }

        // Register event to add already added TFF fonts
        jsPDFAPI$1.events.push(["addFonts", addFonts]);

        // This is where we want to write to the jsPDF object
        jsPDFAPI$1.events.push(["putAdditionalObjects", putFonts]);

        jsPDFAPI$1.events.push([
            "postPutAdditionalObjects",
            function() {
                this._savedFonts = {};
                var fonts = this.internal.fonts;
                for (var key in fonts) {
                    if (hasOwnProperty(fonts, key)) this._savedFonts[key] = fonts[key];

                    if (this.originalFonts.indexOf(key) < 0) delete fonts[key];
                }
            }
        ]);
        jsPDFAPI$1.events.push([
            "putResources",
            function() {
                var fonts = this.internal.fonts;
                var savedFonts = this._savedFonts;

                for (var key in savedFonts) {
                    if (hasOwnProperty(savedFonts, key) && !fonts[key]) fonts[key] = savedFonts[key];
                }
            }
        ]);

        // Function to add TTF fonts
        jsPDF.addTTFFont = addTTFFont;
        */

    });
    defineAmd("@rmlibrary/html-pdf/src/browser-styles.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var pseudoSelectors = ["before", "after"];

        function getBrowserStyles(document, selectorPrefix) {
            var stylesArray = [];
            var pseudos = pseudoSelectors.map(function(p) {
                return {
                    type: p,
                    regex: new RegExp("(.*?)::?" + p + "$")
                };
            });

            var styleSheets = document.styleSheets;

            var pseudo, selector;

            function eachPseudo(pseudoInfo) {
                if (pseudo) {
                    return;
                }
                var match = selector.match(pseudoInfo.regex);
                if (match) {
                    selector = match[1];
                    pseudo = pseudoInfo.type;
                }
            }

            for (var i = 0; i < styleSheets.length; i++) {
                try {
                    var rules = styleSheets[i].cssRules;
                    if (!rules) {
                        continue;
                    }
                    for (var j = 0; j < rules.length; j++) {
                        if (rules[j].type !== 1) {
                            continue;
                        }

                        var selectors = rules[j].selectorText.trim().split(/\s*,\s*/g);
                        var declarations = {};
                        var cssStyle = rules[j].style;
                        var k;

                        for (k = 0; k < cssStyle.length; k++) {
                            declarations[cssStyle[k]] = cssStyle[cssStyle[k]];
                        }

                        for (k = 0; k < selectors.length; k++) {
                            if (!selectorPrefix || selectors[k].indexOf(selectorPrefix) === 0) {
                                selector = selectors[k];
                                pseudo = null;

                                pseudos.forEach(eachPseudo);

                                stylesArray.push({
                                    selector: selector,
                                    declarations: declarations,
                                    pseudo: pseudo
                                });
                            }
                        }
                    }
                } catch (e) {
                    // Do nothing
                }
            }

            return stylesArray;
        }

        module.exports = getBrowserStyles;

    });
    define("@rmlibrary/formatting/src/date-formatting-fr.js", function(require, exports, module) {
        var formatterlanguagejs = require("./formatter-language.js")
        var DateFormatterFrench = /** @class */ (function() {
            function DateFormatterFrench() {}
            /**
             * Returns the current date.
             */
            DateFormatterFrench.prototype.today = function() {
                return new Date();
            };
            /**
             * Takes a number (0-11) or Date object and returns the number of days in that month. Can account for leap years.
             * @param date - The month, either a Date or the number of the month.
             * @param year - Used to check for leap years. Defaults to the current year, can be overriden by the input or by the Date object.
             */
            DateFormatterFrench.prototype.getMonthDays = function(date, year) {
                if (year === void 0) {
                    year = this.today().getFullYear();
                }
                if (typeof date === "number" && (date > 11 || date < 0)) {
                    throw new Error("Function getMonthDays() -> Invalid month value received: " + date);
                }
                var monthNum = typeof date === "number" ? date : date.getMonth();
                var isLeapYear = false;
                if (typeof date === "object") {
                    year = date.getFullYear();
                } else if (year == undefined || year == 0) {
                    year = this.today().getFullYear();
                }
                if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0 || year == 2000) {
                    isLeapYear = true;
                }
                return monthNum == 1 && isLeapYear ? 29 : DateFormatterFrench.monthsList[monthNum].days;
            };
            /**
             * Takes a number for the year, a number for the month, and a number for the day. Returns true if that date is valid.
             * @param year - Must be a 4 digit number.
             * @param month - Must be from 0-11.
             * @param day - Must be greater than 0, upper limit is determined by the month inputted.
             */
            DateFormatterFrench.prototype.isValidDate = function(year, month, day) {
                if (year >= 1000 && year <= 9999) {
                    if (month >= 0 && month <= 11) {
                        if (day >= 1 && day <= this.getMonthDays(month, year)) {
                            return true;
                        } else {
                            throw new Error("Function isValidDate() -> Invalid day received: " + day);
                        }
                    } else {
                        throw new Error("Function isValidDate() -> Invalid month received: " + month);
                    }
                } else {
                    throw new Error("Function isValidDate() -> Invalid year received: " + year);
                }
            };
            /**
             * Takes a number (0-11) or a Date object, and returns the name of that month.
             * See [[activeLanguage]] for more details.
             * @param date - The month, either a Date object or the number of the month.
             * @param abbreviated - Whether to return the full name of the month, or the shortened version. Defaults to false.
             */
            DateFormatterFrench.prototype.getMonthName = function(date, abbreviated) {
                if (abbreviated === void 0) {
                    abbreviated = false;
                }
                if (typeof date === "number" && (date > 11 || date < 0)) {
                    throw new Error("Function getMonthName() -> Invalid month value received: " + date);
                }
                var monthNum = typeof date === "number" ? date : date.getMonth();
                var monthName = abbreviated ?
                    DateFormatterFrench.monthsList[monthNum].shortName :
                    DateFormatterFrench.monthsList[monthNum].fullName;
                return monthName;
            };
            /**
             * Takes a number (1-31) or Date object and returns the suffix for the day.
             * See [[activeLanguage]] for more details.
             * @param date - The day, either a number or a Date object.
             */
            DateFormatterFrench.prototype.getDateSuffix = function(date) {
                if (typeof date === "number" && (date > 31 || date < 0)) {
                    throw new Error("Function getDateSuffix() -> Invalid date value received: " + date);
                }
                var dateNum = typeof date === "number" ? date : date.getDate();
                var dateSuffix = "";
                if (dateNum === 1) {
                    dateSuffix = "er";
                }
                return dateSuffix;
            };
            /**
             * Takes a date string and a string for the format of that date string. Returns a Date object corresponding to the input
             * @param str - The inputted string for the date.
             * @param format - A string with the format of the inputted date string.
             */
            DateFormatterFrench.prototype.parseDate = function(str, format) {
                var parsedDate = new Date();
                format = format.toLowerCase();
                var monthInput = {
                    format: "",
                    content: ""
                };
                var yearInput = {
                    format: "",
                    content: ""
                };
                var dayInput = {
                    format: "",
                    content: ""
                };
                var formatParts = [{
                        format: "yyyy"
                    },
                    {
                        format: "yy"
                    },
                    {
                        format: "mmmm"
                    },
                    {
                        format: "mmm"
                    },
                    {
                        format: "mm"
                    },
                    {
                        format: "m"
                    },
                    {
                        format: "dddd"
                    },
                    {
                        format: "ddd"
                    },
                    {
                        format: "dd"
                    },
                    {
                        format: "d"
                    }
                ];
                var strToArr = str.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                var formatToArr = format.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                if (strToArr.length != 3) {
                    throw new Error("Function parseDate() -> Invalid date string received: " + str);
                }
                if (formatToArr.length != 3) {
                    throw new Error("Function parseDate() -> Invalid format string received: " + format);
                }
                for (var i = 0; i < formatParts.length; i++) {
                    if (formatToArr.indexOf(formatParts[i].format) != -1) {
                        var index = formatToArr.indexOf(formatParts[i].format);
                        if (formatParts[i].format[0] === "y") {
                            yearInput.format = formatToArr[index];
                            yearInput.content = strToArr[index];
                        } else if (formatParts[i].format[0] === "m") {
                            monthInput.format = formatToArr[index];
                            monthInput.content = strToArr[index];
                        } else {
                            dayInput.format = formatToArr[index];
                            dayInput.content = strToArr[index];
                        }
                    }
                }
                // If input year is 2 digits, selects the closest year to the current year
                if (yearInput.format === "yy" && yearInput.content.length === 2) {
                    var currentYear = this.today().getFullYear();
                    var futureYear = Number("20" + yearInput.content);
                    var pastYear = Number("19" + yearInput.content);
                    yearInput.content = (Math.abs(currentYear - futureYear) < Math.abs(currentYear - pastYear) ?
                        futureYear :
                        pastYear).toString();
                } else if (yearInput.format !== "yyyy") {
                    throw new Error("Function parseDate() -> Invalid year format string received: " + yearInput.format);
                }
                // Find the numeric value of a month given the name of the month (either full or abbreviated)
                if (monthInput.format == "mmmm") {
                    monthInput.content = DateFormatterFrench.monthsList
                        .filter(function(month) {
                            return month.fullName == monthInput.content;
                        })[0]
                        .monthNum.toString();
                } else if (monthInput.format == "mmm") {
                    monthInput.content = DateFormatterFrench.monthsList
                        .filter(function(month) {
                            return month.shortName == monthInput.content;
                        })[0]
                        .monthNum.toString();
                } else if (monthInput.format == "mm" || monthInput.format == "m") {
                    monthInput.content = (Number(monthInput.content) - 1).toString();
                } else {
                    throw new Error("Function parseDate() -> Invalid month format string received: " + monthInput.format);
                }
                // If input date has a suffix, remove it
                if (dayInput.format == "dddd" || dayInput.format == "ddd") {
                    dayInput.content = parseInt(dayInput.content).toString();
                } else if (dayInput.format != "dd" && dayInput.format != "d") {
                    throw new Error("Function parseDate() -> Invalid day format string received: " + dayInput.format);
                }
                if (this.isValidDate(Number(yearInput.content), Number(monthInput.content), Number(dayInput.content))) {
                    parsedDate.setFullYear(Number(yearInput.content));
                    parsedDate.setMonth(Number(monthInput.content));
                    parsedDate.setDate(Number(dayInput.content));
                }
                return parsedDate;
            };
            /**
             * Takes a Date object and a format string. Returns a formatted string for the provided date.
             * @param date - The Date object.
             * @param format - A string with the format of the inputted date string.
             */
            DateFormatterFrench.prototype.formatDate = function(date, format) {
                var month = date.getMonth();
                var day = date.getDate();
                var year = date.getFullYear();
                format = format.toLowerCase();
                var formatParts = [{
                        format: "yyyy",
                        content: year.toString()
                    },
                    {
                        format: "yy",
                        content: year.toString().slice(2)
                    },
                    {
                        format: "mmmm",
                        content: this.getMonthName(month)
                    },
                    {
                        format: "mmm",
                        content: this.getMonthName(month, true)
                    },
                    {
                        format: "mm",
                        content: formatterlanguagejs.padWithZeroes(month + 1, 2)
                    },
                    {
                        format: "m",
                        content: (month + 1).toString()
                    },
                    {
                        format: "dddd",
                        content: formatterlanguagejs.padWithZeroes(day, 2) + this.getDateSuffix(day)
                    },
                    {
                        format: "ddd",
                        content: day.toString() + this.getDateSuffix(day)
                    },
                    {
                        format: "dd",
                        content: formatterlanguagejs.padWithZeroes(day, 2)
                    },
                    {
                        format: "d",
                        content: day.toString()
                    }
                ];
                // checking for valid year, month and day inputs in the formatting string
                var testingArr = [];
                var formatToArr = format.split(/\s*,\s*|\s*\/\s*|\s*-\s*|\s+/);
                var _loop_1 = function(i) {
                    testingArr.push(formatParts.filter(function(entry) {
                        return entry.format == formatToArr[i];
                    }));
                };
                for (var i = 0; i < formatToArr.length; i++) {
                    _loop_1(i);
                }
                if (testingArr.length != 3) {
                    throw new Error("Function formatDate() -> Invalid format string received");
                }
                var completedParts = [];
                for (var i = 0; i < formatParts.length; i++) {
                    if (format.search(formatParts[i].format) !== -1 && completedParts.indexOf(formatParts[i].format[0]) == -1) {
                        format = format.replace(formatParts[i].format, formatParts[i].content);
                        completedParts.push(formatParts[i].format[0]);
                    }
                }
                return format;
            };
            DateFormatterFrench.monthsList = [{
                    monthNum: 0,
                    fullName: "janvier",
                    shortName: "janv",
                    days: 31
                },
                {
                    monthNum: 1,
                    fullName: "f\u00E9vrier",
                    shortName: "f\u00E9v",
                    days: 28
                },
                {
                    monthNum: 2,
                    fullName: "mars",
                    shortName: "mars",
                    days: 31
                },
                {
                    monthNum: 3,
                    fullName: "avril",
                    shortName: "avril",
                    days: 30
                },
                {
                    monthNum: 4,
                    fullName: "mai",
                    shortName: "mai",
                    days: 31
                },
                {
                    monthNum: 5,
                    fullName: "juin",
                    shortName: "juin",
                    days: 30
                },
                {
                    monthNum: 6,
                    fullName: "juillet",
                    shortName: "juil",
                    days: 31
                },
                {
                    monthNum: 7,
                    fullName: "ao\u00FBt",
                    shortName: "ao\u00FBt",
                    days: 31
                },
                {
                    monthNum: 8,
                    fullName: "septembre",
                    shortName: "sept",
                    days: 30
                },
                {
                    monthNum: 9,
                    fullName: "octobre",
                    shortName: "oct",
                    days: 31
                },
                {
                    monthNum: 10,
                    fullName: "novembre",
                    shortName: "nov",
                    days: 30
                },
                {
                    monthNum: 11,
                    fullName: "d\u00E9cembre",
                    shortName: "d\u00E9c",
                    days: 31
                }
            ];
            return DateFormatterFrench;
        }());
        var DEFAULT_EXPORT = DateFormatterFrench;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9kYXRlLWZvcm1hdHRpbmctZnIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFpQixhQUFhLEVBQUUsTUFBTSx5QkFBeUIsQ0FBQztBQUV2RTtJQUFBO0lBNlBBLENBQUM7SUE3T0c7O09BRUc7SUFDSSxtQ0FBSyxHQUFaO1FBQ0ksT0FBTyxJQUFJLElBQUksRUFBRSxDQUFDO0lBQ3RCLENBQUM7SUFFRDs7OztPQUlHO0lBQ0ksMENBQVksR0FBbkIsVUFBb0IsSUFBbUIsRUFBRSxJQUF5QztRQUF6QyxxQkFBQSxFQUFBLE9BQWUsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDLFdBQVcsRUFBRTtRQUM5RSxJQUFJLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxDQUFDLElBQUksR0FBRyxFQUFFLElBQUksSUFBSSxHQUFHLENBQUMsQ0FBQyxFQUFFO1lBQ3JELE1BQU0sSUFBSSxLQUFLLENBQUMsMkRBQTJELEdBQUcsSUFBSSxDQUFDLENBQUM7U0FDdkY7UUFFRCxJQUFNLFFBQVEsR0FBVyxPQUFPLElBQUksS0FBSyxRQUFRLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQzNFLElBQUksVUFBVSxHQUFHLEtBQUssQ0FBQztRQUV2QixJQUFJLE9BQU8sSUFBSSxLQUFLLFFBQVE7WUFBRSxJQUFJLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO2FBQ25ELElBQUksSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLElBQUksQ0FBQztZQUFFLElBQUksR0FBRyxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUM7UUFFM0UsSUFBSSxDQUFDLElBQUksR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksR0FBRyxHQUFHLElBQUksQ0FBQyxDQUFDLElBQUksSUFBSSxHQUFHLEdBQUcsSUFBSSxDQUFDLElBQUksSUFBSSxJQUFJLElBQUk7WUFBRSxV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RUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLFdBQVcsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7UUFDbkUsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFO1FBQ2hFLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxRQUFRLEVBQUUsVUFBVSxFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRTtRQUNsRSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsUUFBUSxFQUFFLGVBQWUsRUFBRSxTQUFTLEVBQUUsVUFBVSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7S0FDL0UsQ0FBQztJQStPTiwwQkFBQztDQTdQRCxBQTZQQyxJQUFBO2VBN1BvQixtQkFBbUIiLCJmaWxlIjoic3JjL2RhdGUtZm9ybWF0dGluZy1mci5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERhdGVGb3JtYXR0ZXIsIHBhZFdpdGhaZXJvZXMgfSBmcm9tIFwiLi9mb3JtYXR0ZXItbGFuZ3VhZ2UuanNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIERhdGVGb3JtYXR0ZXJGcmVuY2ggaW1wbGVtZW50cyBEYXRlRm9ybWF0dGVyIHtcclxuICAgIHByaXZhdGUgc3RhdGljIG1vbnRoc0xpc3QgPSBbXHJcbiAgICAgICAgeyBtb250aE51bTogMCwgZnVsbE5hbWU6IFwiamFudmllclwiLCBzaG9ydE5hbWU6IFwiamFudlwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDEsIGZ1bGxOYW1lOiBcImZcXHUwMEU5dnJpZXJcIiwgc2hvcnROYW1lOiBcImZcXHUwMEU5dlwiLCBkYXlzOiAyOCB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDIsIGZ1bGxOYW1lOiBcIm1hcnNcIiwgc2hvcnROYW1lOiBcIm1hcnNcIiwgZGF5czogMzEgfSxcclxuICAgICAgICB7IG1vbnRoTnVtOiAzLCBmdWxsTmFtZTogXCJhdnJpbFwiLCBzaG9ydE5hbWU6IFwiYXZyaWxcIiwgZGF5czogMzAgfSxcclxuICAgICAgICB7IG1vbnRoTnVtOiA0LCBmdWxsTmFtZTogXCJtYWlcIiwgc2hvcnROYW1lOiBcIm1haVwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDUsIGZ1bGxOYW1lOiBcImp1aW5cIiwgc2hvcnROYW1lOiBcImp1aW5cIiwgZGF5czogMzAgfSxcclxuICAgICAgICB7IG1vbnRoTnVtOiA2LCBmdWxsTmFtZTogXCJqdWlsbGV0XCIsIHNob3J0TmFtZTogXCJqdWlsXCIsIGRheXM6IDMxIH0sXHJcbiAgICAgICAgeyBtb250aE51bTogNywgZnVsbE5hbWU6IFwiYW9cXHUwMEZCdFwiLCBzaG9ydE5hbWU6IFwiYW9cXHUwMEZCdFwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDgsIGZ1bGxOYW1lOiBcInNlcHRlbWJyZVwiLCBzaG9ydE5hbWU6IFwic2VwdFwiLCBkYXlzOiAzMCB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDksIGZ1bGxOYW1lOiBcIm9jdG9icmVcIiwgc2hvcnROYW1lOiBcIm9jdFwiLCBkYXlzOiAzMSB9LFxyXG4gICAgICAgIHsgbW9udGhOdW06IDEwLCBmdWxsTmFtZTogXCJub3ZlbWJyZVwiLCBzaG9ydE5hbWU6IFwibm92XCIsIGRheXM6IDMwIH0sXHJcbiAgICAgICAgeyBtb250aE51bTogMTEsIGZ1bGxOYW1lOiBcImRcXHUwMEU5Y2VtYnJlXCIsIHNob3J0TmFtZTogXCJkXFx1MDBFOWNcIiwgZGF5czogMzEgfSxcclxuICAgIF07XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBSZXR1cm5zIHRoZSBjdXJyZW50IGRhdGUuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyB0b2RheSgpOiBEYXRlIHtcclxuICAgICAgICByZXR1cm4gbmV3IERhdGUoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIFRha2VzIGEgbnVtYmVyICgwLTExKSBvciBEYXRlIG9iamVjdCBhbmQgcmV0dXJucyB0aGUgbnVtYmVyIG9mIGRheXMgaW4gdGhhdCBtb250aC4gQ2FuIGFjY291bnQgZm9yIGxlYXAgeWVhcnMuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBtb250aCwgZWl0aGVyIGEgRGF0ZSBvciB0aGUgbnVtYmVyIG9mIHRoZSBtb250aC5cclxuICAgICAqIEBwYXJhbSB5ZWFyIC0gVXNlZCB0byBjaGVjayBmb3IgbGVhcCB5ZWFycy4gRGVmYXVsdHMgdG8gdGhlIGN1cnJlbnQgeWVhciwgY2FuIGJlIG92ZXJyaWRlbiBieSB0aGUgaW5wdXQgb3IgYnkgdGhlIERhdGUgb2JqZWN0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZ2V0TW9udGhEYXlzKGRhdGU6IERhdGUgfCBudW1iZXIsIHllYXI6IG51bWJlciA9IHRoaXMudG9kYXkoKS5nZXRGdWxsWWVhcigpKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAodHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgJiYgKGRhdGUgPiAxMSB8fCBkYXRlIDwgMCkpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZ2V0TW9udGhEYXlzKCkgLT4gSW52YWxpZCBtb250aCB2YWx1ZSByZWNlaXZlZDogXCIgKyBkYXRlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IG1vbnRoTnVtOiBudW1iZXIgPSB0eXBlb2YgZGF0ZSA9PT0gXCJudW1iZXJcIiA/IGRhdGUgOiBkYXRlLmdldE1vbnRoKCk7XHJcbiAgICAgICAgbGV0IGlzTGVhcFllYXIgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBkYXRlID09PSBcIm9iamVjdFwiKSB5ZWFyID0gZGF0ZS5nZXRGdWxsWWVhcigpO1xyXG4gICAgICAgIGVsc2UgaWYgKHllYXIgPT0gdW5kZWZpbmVkIHx8IHllYXIgPT0gMCkgeWVhciA9IHRoaXMudG9kYXkoKS5nZXRGdWxsWWVhcigpO1xyXG5cclxuICAgICAgICBpZiAoKHllYXIgJSA0ID09IDAgJiYgeWVhciAlIDEwMCAhPSAwKSB8fCB5ZWFyICUgNDAwID09IDAgfHwgeWVhciA9PSAyMDAwKSBpc0xlYXBZZWFyID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgcmV0dXJuIG1vbnRoTnVtID09IDEgJiYgaXNMZWFwWWVhciA/IDI5IDogRGF0ZUZvcm1hdHRlckZyZW5jaC5tb250aHNMaXN0W21vbnRoTnVtXS5kYXlzO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBudW1iZXIgZm9yIHRoZSB5ZWFyLCBhIG51bWJlciBmb3IgdGhlIG1vbnRoLCBhbmQgYSBudW1iZXIgZm9yIHRoZSBkYXkuIFJldHVybnMgdHJ1ZSBpZiB0aGF0IGRhdGUgaXMgdmFsaWQuXHJcbiAgICAgKiBAcGFyYW0geWVhciAtIE11c3QgYmUgYSA0IGRpZ2l0IG51bWJlci5cclxuICAgICAqIEBwYXJhbSBtb250aCAtIE11c3QgYmUgZnJvbSAwLTExLlxyXG4gICAgICogQHBhcmFtIGRheSAtIE11c3QgYmUgZ3JlYXRlciB0aGFuIDAsIHVwcGVyIGxpbWl0IGlzIGRldGVybWluZWQgYnkgdGhlIG1vbnRoIGlucHV0dGVkLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgaXNWYWxpZERhdGUoeWVhcjogbnVtYmVyLCBtb250aDogbnVtYmVyLCBkYXk6IG51bWJlcik6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICh5ZWFyID49IDEwMDAgJiYgeWVhciA8PSA5OTk5KSB7XHJcbiAgICAgICAgICAgIGlmIChtb250aCA+PSAwICYmIG1vbnRoIDw9IDExKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZGF5ID49IDEgJiYgZGF5IDw9IHRoaXMuZ2V0TW9udGhEYXlzKG1vbnRoLCB5ZWFyKSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGdW5jdGlvbiBpc1ZhbGlkRGF0ZSgpIC0+IEludmFsaWQgZGF5IHJlY2VpdmVkOiBcIiArIGRheSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGdW5jdGlvbiBpc1ZhbGlkRGF0ZSgpIC0+IEludmFsaWQgbW9udGggcmVjZWl2ZWQ6IFwiICsgbW9udGgpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gaXNWYWxpZERhdGUoKSAtPiBJbnZhbGlkIHllYXIgcmVjZWl2ZWQ6IFwiICsgeWVhcik7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBudW1iZXIgKDAtMTEpIG9yIGEgRGF0ZSBvYmplY3QsIGFuZCByZXR1cm5zIHRoZSBuYW1lIG9mIHRoYXQgbW9udGguXHJcbiAgICAgKiBTZWUgW1thY3RpdmVMYW5ndWFnZV1dIGZvciBtb3JlIGRldGFpbHMuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBtb250aCwgZWl0aGVyIGEgRGF0ZSBvYmplY3Qgb3IgdGhlIG51bWJlciBvZiB0aGUgbW9udGguXHJcbiAgICAgKiBAcGFyYW0gYWJicmV2aWF0ZWQgLSBXaGV0aGVyIHRvIHJldHVybiB0aGUgZnVsbCBuYW1lIG9mIHRoZSBtb250aCwgb3IgdGhlIHNob3J0ZW5lZCB2ZXJzaW9uLiBEZWZhdWx0cyB0byBmYWxzZS5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGdldE1vbnRoTmFtZShkYXRlOiBEYXRlIHwgbnVtYmVyLCBhYmJyZXZpYXRlZCA9IGZhbHNlKTogc3RyaW5nIHtcclxuICAgICAgICBpZiAodHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgJiYgKGRhdGUgPiAxMSB8fCBkYXRlIDwgMCkpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZ2V0TW9udGhOYW1lKCkgLT4gSW52YWxpZCBtb250aCB2YWx1ZSByZWNlaXZlZDogXCIgKyBkYXRlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IG1vbnRoTnVtOiBudW1iZXIgPSB0eXBlb2YgZGF0ZSA9PT0gXCJudW1iZXJcIiA/IGRhdGUgOiBkYXRlLmdldE1vbnRoKCk7XHJcbiAgICAgICAgY29uc3QgbW9udGhOYW1lOiBzdHJpbmcgPSBhYmJyZXZpYXRlZFxyXG4gICAgICAgICAgICA/IERhdGVGb3JtYXR0ZXJGcmVuY2gubW9udGhzTGlzdFttb250aE51bV0uc2hvcnROYW1lXHJcbiAgICAgICAgICAgIDogRGF0ZUZvcm1hdHRlckZyZW5jaC5tb250aHNMaXN0W21vbnRoTnVtXS5mdWxsTmFtZTtcclxuICAgICAgICByZXR1cm4gbW9udGhOYW1lO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBudW1iZXIgKDEtMzEpIG9yIERhdGUgb2JqZWN0IGFuZCByZXR1cm5zIHRoZSBzdWZmaXggZm9yIHRoZSBkYXkuXHJcbiAgICAgKiBTZWUgW1thY3RpdmVMYW5ndWFnZV1dIGZvciBtb3JlIGRldGFpbHMuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBkYXksIGVpdGhlciBhIG51bWJlciBvciBhIERhdGUgb2JqZWN0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZ2V0RGF0ZVN1ZmZpeChkYXRlOiBEYXRlIHwgbnVtYmVyKTogc3RyaW5nIHtcclxuICAgICAgICBpZiAodHlwZW9mIGRhdGUgPT09IFwibnVtYmVyXCIgJiYgKGRhdGUgPiAzMSB8fCBkYXRlIDwgMCkpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gZ2V0RGF0ZVN1ZmZpeCgpIC0+IEludmFsaWQgZGF0ZSB2YWx1ZSByZWNlaXZlZDogXCIgKyBkYXRlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGRhdGVOdW06IG51bWJlciA9IHR5cGVvZiBkYXRlID09PSBcIm51bWJlclwiID8gZGF0ZSA6IGRhdGUuZ2V0RGF0ZSgpO1xyXG4gICAgICAgIGxldCBkYXRlU3VmZml4ID0gXCJcIjtcclxuXHJcbiAgICAgICAgaWYgKGRhdGVOdW0gPT09IDEpIHtcclxuICAgICAgICAgICAgZGF0ZVN1ZmZpeCA9IFwiZXJcIjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBkYXRlU3VmZml4O1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBkYXRlIHN0cmluZyBhbmQgYSBzdHJpbmcgZm9yIHRoZSBmb3JtYXQgb2YgdGhhdCBkYXRlIHN0cmluZy4gUmV0dXJucyBhIERhdGUgb2JqZWN0IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGlucHV0XHJcbiAgICAgKiBAcGFyYW0gc3RyIC0gVGhlIGlucHV0dGVkIHN0cmluZyBmb3IgdGhlIGRhdGUuXHJcbiAgICAgKiBAcGFyYW0gZm9ybWF0IC0gQSBzdHJpbmcgd2l0aCB0aGUgZm9ybWF0IG9mIHRoZSBpbnB1dHRlZCBkYXRlIHN0cmluZy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIHBhcnNlRGF0ZShzdHI6IHN0cmluZywgZm9ybWF0OiBzdHJpbmcpOiBEYXRlIHtcclxuICAgICAgICBjb25zdCBwYXJzZWREYXRlID0gbmV3IERhdGUoKTtcclxuXHJcbiAgICAgICAgZm9ybWF0ID0gZm9ybWF0LnRvTG93ZXJDYXNlKCk7XHJcblxyXG4gICAgICAgIGNvbnN0IG1vbnRoSW5wdXQgPSB7IGZvcm1hdDogXCJcIiwgY29udGVudDogXCJcIiB9O1xyXG4gICAgICAgIGNvbnN0IHllYXJJbnB1dCA9IHsgZm9ybWF0OiBcIlwiLCBjb250ZW50OiBcIlwiIH07XHJcbiAgICAgICAgY29uc3QgZGF5SW5wdXQgPSB7IGZvcm1hdDogXCJcIiwgY29udGVudDogXCJcIiB9O1xyXG4gICAgICAgIGNvbnN0IGZvcm1hdFBhcnRzID0gW1xyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJ5eXl5XCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwieXlcIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbW1tXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwibW1tXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwibW1cIiB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRkZFwiIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcImRkZFwiIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcImRkXCIgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZFwiIH0sXHJcbiAgICAgICAgXTtcclxuXHJcbiAgICAgICAgY29uc3Qgc3RyVG9BcnI6IHN0cmluZ1tdID0gc3RyLnNwbGl0KC9cXHMqLFxccyp8XFxzKlxcL1xccyp8XFxzKi1cXHMqfFxccysvKTtcclxuICAgICAgICBjb25zdCBmb3JtYXRUb0Fycjogc3RyaW5nW10gPSBmb3JtYXQuc3BsaXQoL1xccyosXFxzKnxcXHMqXFwvXFxzKnxcXHMqLVxccyp8XFxzKy8pO1xyXG5cclxuICAgICAgICBpZiAoc3RyVG9BcnIubGVuZ3RoICE9IDMpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gcGFyc2VEYXRlKCkgLT4gSW52YWxpZCBkYXRlIHN0cmluZyByZWNlaXZlZDogXCIgKyBzdHIpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoZm9ybWF0VG9BcnIubGVuZ3RoICE9IDMpIHtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRnVuY3Rpb24gcGFyc2VEYXRlKCkgLT4gSW52YWxpZCBmb3JtYXQgc3RyaW5nIHJlY2VpdmVkOiBcIiArIGZvcm1hdCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZvcm1hdFBhcnRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGlmIChmb3JtYXRUb0Fyci5pbmRleE9mKGZvcm1hdFBhcnRzW2ldLmZvcm1hdCkgIT0gLTEpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gZm9ybWF0VG9BcnIuaW5kZXhPZihmb3JtYXRQYXJ0c1tpXS5mb3JtYXQpO1xyXG4gICAgICAgICAgICAgICAgaWYgKGZvcm1hdFBhcnRzW2ldLmZvcm1hdFswXSA9PT0gXCJ5XCIpIHtcclxuICAgICAgICAgICAgICAgICAgICB5ZWFySW5wdXQuZm9ybWF0ID0gZm9ybWF0VG9BcnJbaW5kZXhdO1xyXG4gICAgICAgICAgICAgICAgICAgIHllYXJJbnB1dC5jb250ZW50ID0gc3RyVG9BcnJbaW5kZXhdO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChmb3JtYXRQYXJ0c1tpXS5mb3JtYXRbMF0gPT09IFwibVwiKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbW9udGhJbnB1dC5mb3JtYXQgPSBmb3JtYXRUb0FycltpbmRleF07XHJcbiAgICAgICAgICAgICAgICAgICAgbW9udGhJbnB1dC5jb250ZW50ID0gc3RyVG9BcnJbaW5kZXhdO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICBkYXlJbnB1dC5mb3JtYXQgPSBmb3JtYXRUb0FycltpbmRleF07XHJcbiAgICAgICAgICAgICAgICAgICAgZGF5SW5wdXQuY29udGVudCA9IHN0clRvQXJyW2luZGV4XTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gSWYgaW5wdXQgeWVhciBpcyAyIGRpZ2l0cywgc2VsZWN0cyB0aGUgY2xvc2VzdCB5ZWFyIHRvIHRoZSBjdXJyZW50IHllYXJcclxuICAgICAgICBpZiAoeWVhcklucHV0LmZvcm1hdCA9PT0gXCJ5eVwiICYmIHllYXJJbnB1dC5jb250ZW50Lmxlbmd0aCA9PT0gMikge1xyXG4gICAgICAgICAgICBjb25zdCBjdXJyZW50WWVhciA9IHRoaXMudG9kYXkoKS5nZXRGdWxsWWVhcigpO1xyXG4gICAgICAgICAgICBjb25zdCBmdXR1cmVZZWFyID0gTnVtYmVyKFwiMjBcIiArIHllYXJJbnB1dC5jb250ZW50KTtcclxuICAgICAgICAgICAgY29uc3QgcGFzdFllYXIgPSBOdW1iZXIoXCIxOVwiICsgeWVhcklucHV0LmNvbnRlbnQpO1xyXG4gICAgICAgICAgICB5ZWFySW5wdXQuY29udGVudCA9IChNYXRoLmFicyhjdXJyZW50WWVhciAtIGZ1dHVyZVllYXIpIDwgTWF0aC5hYnMoY3VycmVudFllYXIgLSBwYXN0WWVhcilcclxuICAgICAgICAgICAgICAgID8gZnV0dXJlWWVhclxyXG4gICAgICAgICAgICAgICAgOiBwYXN0WWVhclxyXG4gICAgICAgICAgICApLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgfSBlbHNlIGlmICh5ZWFySW5wdXQuZm9ybWF0ICE9PSBcInl5eXlcIikge1xyXG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGdW5jdGlvbiBwYXJzZURhdGUoKSAtPiBJbnZhbGlkIHllYXIgZm9ybWF0IHN0cmluZyByZWNlaXZlZDogXCIgKyB5ZWFySW5wdXQuZm9ybWF0KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIEZpbmQgdGhlIG51bWVyaWMgdmFsdWUgb2YgYSBtb250aCBnaXZlbiB0aGUgbmFtZSBvZiB0aGUgbW9udGggKGVpdGhlciBmdWxsIG9yIGFiYnJldmlhdGVkKVxyXG4gICAgICAgIGlmIChtb250aElucHV0LmZvcm1hdCA9PSBcIm1tbW1cIikge1xyXG4gICAgICAgICAgICBtb250aElucHV0LmNvbnRlbnQgPSBEYXRlRm9ybWF0dGVyRnJlbmNoLm1vbnRoc0xpc3RcclxuICAgICAgICAgICAgICAgIC5maWx0ZXIoZnVuY3Rpb24obW9udGgpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gbW9udGguZnVsbE5hbWUgPT0gbW9udGhJbnB1dC5jb250ZW50O1xyXG4gICAgICAgICAgICAgICAgfSlbMF1cclxuICAgICAgICAgICAgICAgIC5tb250aE51bS50b1N0cmluZygpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAobW9udGhJbnB1dC5mb3JtYXQgPT0gXCJtbW1cIikge1xyXG4gICAgICAgICAgICBtb250aElucHV0LmNvbnRlbnQgPSBEYXRlRm9ybWF0dGVyRnJlbmNoLm1vbnRoc0xpc3RcclxuICAgICAgICAgICAgICAgIC5maWx0ZXIoZnVuY3Rpb24obW9udGgpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gbW9udGguc2hvcnROYW1lID09IG1vbnRoSW5wdXQuY29udGVudDtcclxuICAgICAgICAgICAgICAgIH0pWzBdXHJcbiAgICAgICAgICAgICAgICAubW9udGhOdW0udG9TdHJpbmcoKTtcclxuICAgICAgICB9IGVsc2UgaWYgKG1vbnRoSW5wdXQuZm9ybWF0ID09IFwibW1cIiB8fCBtb250aElucHV0LmZvcm1hdCA9PSBcIm1cIikge1xyXG4gICAgICAgICAgICBtb250aElucHV0LmNvbnRlbnQgPSAoTnVtYmVyKG1vbnRoSW5wdXQuY29udGVudCkgLSAxKS50b1N0cmluZygpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIHBhcnNlRGF0ZSgpIC0+IEludmFsaWQgbW9udGggZm9ybWF0IHN0cmluZyByZWNlaXZlZDogXCIgKyBtb250aElucHV0LmZvcm1hdCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBJZiBpbnB1dCBkYXRlIGhhcyBhIHN1ZmZpeCwgcmVtb3ZlIGl0XHJcbiAgICAgICAgaWYgKGRheUlucHV0LmZvcm1hdCA9PSBcImRkZGRcIiB8fCBkYXlJbnB1dC5mb3JtYXQgPT0gXCJkZGRcIikge1xyXG4gICAgICAgICAgICBkYXlJbnB1dC5jb250ZW50ID0gcGFyc2VJbnQoZGF5SW5wdXQuY29udGVudCkudG9TdHJpbmcoKTtcclxuICAgICAgICB9IGVsc2UgaWYgKGRheUlucHV0LmZvcm1hdCAhPSBcImRkXCIgJiYgZGF5SW5wdXQuZm9ybWF0ICE9IFwiZFwiKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIHBhcnNlRGF0ZSgpIC0+IEludmFsaWQgZGF5IGZvcm1hdCBzdHJpbmcgcmVjZWl2ZWQ6IFwiICsgZGF5SW5wdXQuZm9ybWF0KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmlzVmFsaWREYXRlKE51bWJlcih5ZWFySW5wdXQuY29udGVudCksIE51bWJlcihtb250aElucHV0LmNvbnRlbnQpLCBOdW1iZXIoZGF5SW5wdXQuY29udGVudCkpKSB7XHJcbiAgICAgICAgICAgIHBhcnNlZERhdGUuc2V0RnVsbFllYXIoTnVtYmVyKHllYXJJbnB1dC5jb250ZW50KSk7XHJcbiAgICAgICAgICAgIHBhcnNlZERhdGUuc2V0TW9udGgoTnVtYmVyKG1vbnRoSW5wdXQuY29udGVudCkpO1xyXG4gICAgICAgICAgICBwYXJzZWREYXRlLnNldERhdGUoTnVtYmVyKGRheUlucHV0LmNvbnRlbnQpKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBwYXJzZWREYXRlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogVGFrZXMgYSBEYXRlIG9iamVjdCBhbmQgYSBmb3JtYXQgc3RyaW5nLiBSZXR1cm5zIGEgZm9ybWF0dGVkIHN0cmluZyBmb3IgdGhlIHByb3ZpZGVkIGRhdGUuXHJcbiAgICAgKiBAcGFyYW0gZGF0ZSAtIFRoZSBEYXRlIG9iamVjdC5cclxuICAgICAqIEBwYXJhbSBmb3JtYXQgLSBBIHN0cmluZyB3aXRoIHRoZSBmb3JtYXQgb2YgdGhlIGlucHV0dGVkIGRhdGUgc3RyaW5nLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZm9ybWF0RGF0ZShkYXRlOiBEYXRlLCBmb3JtYXQ6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICAgICAgY29uc3QgbW9udGg6IG51bWJlciA9IGRhdGUuZ2V0TW9udGgoKTtcclxuICAgICAgICBjb25zdCBkYXk6IG51bWJlciA9IGRhdGUuZ2V0RGF0ZSgpO1xyXG4gICAgICAgIGNvbnN0IHllYXI6IG51bWJlciA9IGRhdGUuZ2V0RnVsbFllYXIoKTtcclxuXHJcbiAgICAgICAgZm9ybWF0ID0gZm9ybWF0LnRvTG93ZXJDYXNlKCk7XHJcblxyXG4gICAgICAgIGNvbnN0IGZvcm1hdFBhcnRzID0gW1xyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJ5eXl5XCIsIGNvbnRlbnQ6IHllYXIudG9TdHJpbmcoKSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJ5eVwiLCBjb250ZW50OiB5ZWFyLnRvU3RyaW5nKCkuc2xpY2UoMikgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwibW1tbVwiLCBjb250ZW50OiB0aGlzLmdldE1vbnRoTmFtZShtb250aCkgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwibW1tXCIsIGNvbnRlbnQ6IHRoaXMuZ2V0TW9udGhOYW1lKG1vbnRoLCB0cnVlKSB9LFxyXG4gICAgICAgICAgICB7IGZvcm1hdDogXCJtbVwiLCBjb250ZW50OiBwYWRXaXRoWmVyb2VzKG1vbnRoICsgMSwgMikgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwibVwiLCBjb250ZW50OiAobW9udGggKyAxKS50b1N0cmluZygpIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcImRkZGRcIiwgY29udGVudDogcGFkV2l0aFplcm9lcyhkYXksIDIpICsgdGhpcy5nZXREYXRlU3VmZml4KGRheSkgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRkXCIsIGNvbnRlbnQ6IGRheS50b1N0cmluZygpICsgdGhpcy5nZXREYXRlU3VmZml4KGRheSkgfSxcclxuICAgICAgICAgICAgeyBmb3JtYXQ6IFwiZGRcIiwgY29udGVudDogcGFkV2l0aFplcm9lcyhkYXksIDIpIH0sXHJcbiAgICAgICAgICAgIHsgZm9ybWF0OiBcImRcIiwgY29udGVudDogZGF5LnRvU3RyaW5nKCkgfSxcclxuICAgICAgICBdO1xyXG5cclxuICAgICAgICAvLyBjaGVja2luZyBmb3IgdmFsaWQgeWVhciwgbW9udGggYW5kIGRheSBpbnB1dHMgaW4gdGhlIGZvcm1hdHRpbmcgc3RyaW5nXHJcbiAgICAgICAgY29uc3QgdGVzdGluZ0FyciA9IFtdO1xyXG4gICAgICAgIGNvbnN0IGZvcm1hdFRvQXJyOiBzdHJpbmdbXSA9IGZvcm1hdC5zcGxpdCgvXFxzKixcXHMqfFxccypcXC9cXHMqfFxccyotXFxzKnxcXHMrLyk7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBmb3JtYXRUb0Fyci5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICB0ZXN0aW5nQXJyLnB1c2goXHJcbiAgICAgICAgICAgICAgICBmb3JtYXRQYXJ0cy5maWx0ZXIoZnVuY3Rpb24oZW50cnkpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZW50cnkuZm9ybWF0ID09IGZvcm1hdFRvQXJyW2ldO1xyXG4gICAgICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmICh0ZXN0aW5nQXJyLmxlbmd0aCAhPSAzKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZ1bmN0aW9uIGZvcm1hdERhdGUoKSAtPiBJbnZhbGlkIGZvcm1hdCBzdHJpbmcgcmVjZWl2ZWRcIik7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjb21wbGV0ZWRQYXJ0czogc3RyaW5nW10gPSBbXTtcclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZvcm1hdFBhcnRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGlmIChmb3JtYXQuc2VhcmNoKGZvcm1hdFBhcnRzW2ldLmZvcm1hdCkgIT09IC0xICYmIGNvbXBsZXRlZFBhcnRzLmluZGV4T2YoZm9ybWF0UGFydHNbaV0uZm9ybWF0WzBdKSA9PSAtMSkge1xyXG4gICAgICAgICAgICAgICAgZm9ybWF0ID0gZm9ybWF0LnJlcGxhY2UoZm9ybWF0UGFydHNbaV0uZm9ybWF0LCBmb3JtYXRQYXJ0c1tpXS5jb250ZW50KTtcclxuICAgICAgICAgICAgICAgIGNvbXBsZXRlZFBhcnRzLnB1c2goZm9ybWF0UGFydHNbaV0uZm9ybWF0WzBdKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIGZvcm1hdDtcclxuICAgIH1cclxufVxyXG4iXX0=

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/formatting/src/formatter-language.js", function(require, exports, module) {
        var textformattingenjs = require("./text-formatting-en.js")
        var dateformattingenjs = require("./date-formatting-en.js")
        var textformattingfrjs = require("./text-formatting-fr.js")
        var dateformattingfrjs = require("./date-formatting-fr.js")
        /**
         * Takes a number and returns it as a string, front padded with zeroes up to the requisite number of digits.
         * @param number - Number to be padded.
         * @param digits - Total number of digits for the output.
         */
        function padWithZeroes(number, digits) {
            if (digits === void 0) {
                digits = 2;
            }
            var output = number.toString();
            var zeroes = [];
            for (var i = output.length; i < digits; i++) {
                zeroes.push("0");
            }
            var zeroString = zeroes.join("");
            return zeroString + output;
        }
        var langModule = {
            en: {
                text: new textformattingenjs.default(),
                date: new dateformattingenjs.default(),
            },
            fr: {
                text: new textformattingfrjs.default(),
                date: new dateformattingfrjs.default(),
            },
        };

        function getLangModule(options) {
            if (typeof options !== "undefined") {
                if (langModule[options.lang]) {
                    return langModule[options.lang];
                } else {
                    throw new Error("Error: invalid language");
                }
            } else {
                var docLang = 'en';
                if (langModule[docLang]) {
                    return langModule[docLang];
                } else {
                    throw new Error("Error: invalid language");
                }
            }
        }

        function registerLanguage(lang, implementation) {
            // check if language already exists or is registered
            if (langModule[lang]) {
                throw new Error("Error: cannot override an existing language");
            } else {
                langModule[lang] = {
                    text: {
                        parseNumber: langModule.en.text.parseNumber,
                        format: implementation.format,
                        formatNumber: langModule.en.text.formatNumber,
                        formatCurrency: langModule.en.text.formatCurrency,
                        formatPercentage: langModule.en.text.formatPercentage,
                    },
                    date: {
                        today: langModule.en.date.today,
                        getMonthDays: langModule.en.date.getMonthDays,
                        isValidDate: langModule.en.date.isValidDate,
                        getMonthName: implementation.getMonthName,
                        getDateSuffix: implementation.getDateSuffix,
                        parseDate: implementation.parseDate,
                        formatDate: implementation.formatDate,
                    },
                };
            }
        }

        function removeLanguage(lang) {
            if (lang == "en" || lang == "fr") {
                throw new Error("Error: cannot delete a default language");
            } else if (langModule[lang]) {
                delete langModule[lang];
            } else {
                throw new Error("Error: language does not exist");
            }
        }
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9mb3JtYXR0ZXItbGFuZ3VhZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxvQkFBb0IsTUFBTSx5QkFBeUIsQ0FBQztBQUMzRCxPQUFPLG9CQUFvQixNQUFNLHlCQUF5QixDQUFDO0FBQzNELE9BQU8sbUJBQW1CLE1BQU0seUJBQXlCLENBQUM7QUFDMUQsT0FBTyxtQkFBbUIsTUFBTSx5QkFBeUIsQ0FBQztBQTZEMUQ7Ozs7R0FJRztBQUNILE1BQU0sVUFBVSxhQUFhLENBQUMsTUFBYyxFQUFFLE1BQVU7SUFBVix1QkFBQSxFQUFBLFVBQVU7SUFDcEQsSUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLFFBQVEsRUFBRSxDQUFDO0lBQ2pDLElBQU0sTUFBTSxHQUFhLEVBQUUsQ0FBQztJQUM1QixLQUFLLElBQUksQ0FBQyxHQUFHLE1BQU0sQ0FBQyxNQUFNLEVBQUUsQ0FBQyxHQUFHLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtRQUN6QyxNQUFNLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0tBQ3BCO0lBQ0QsSUFBTSxVQUFVLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztJQUNuQyxPQUFPLFVBQVUsR0FBRyxNQUFNLENBQUM7QUFDL0IsQ0FBQztBQUVELElBQU0sVUFBVSxHQUFlO0lBQzNCLEVBQUUsRUFBRTtRQUNBLElBQUksRUFBRSxJQUFJLG9CQUFvQixFQUFFO1FBQ2hDLElBQUksRUFBRSxJQUFJLG9CQUFvQixFQUFFO0tBQ25DO0lBQ0QsRUFBRSxFQUFFO1FBQ0EsSUFBSSxFQUFFLElBQUksbUJBQW1CLEVBQUU7UUFDL0IsSUFBSSxFQUFFLElBQUksbUJBQW1CLEVBQUU7S0FDbEM7Q0FDSixDQUFDO0FBRUYsTUFBTSxVQUFVLGFBQWEsQ0FBQyxPQUEyQjtJQUNyRCxJQUFJLE9BQU8sT0FBTyxLQUFLLFdBQVcsRUFBRTtRQUNoQyxJQUFJLFVBQVUsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUU7WUFDMUIsT0FBTyxVQUFVLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDO1NBQ25DOztZQUFNLE1BQU0sSUFBSSxLQUFLLENBQUMseUJBQXlCLENBQUMsQ0FBQztLQUNyRDtTQUFNO1FBQ0gsSUFBTSxPQUFPLEdBQUcsUUFBUSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUM7UUFDOUMsSUFBSSxVQUFVLENBQUMsT0FBTyxDQUFDLEVBQUU7WUFDckIsT0FBTyxVQUFVLENBQUMsT0FBTyxDQUFDLENBQUM7U0FDOUI7O1lBQU0sTUFBTSxJQUFJLEtBQUssQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDO0tBQ3JEO0FBQ0wsQ0FBQztBQUVELE1BQU0sVUFBVSxnQkFBZ0IsQ0FBQyxJQUFZLEVBQUUsY0FBaUM7SUFDNUUsb0RBQW9EO0lBQ3BELElBQUksVUFBVSxDQUFDLElBQUksQ0FBQyxFQUFFO1FBQ2xCLE1BQU0sSUFBSSxLQUFLLENBQUMsNkNBQTZDLENBQUMsQ0FBQztLQUNsRTtTQUFNO1FBQ0gsVUFBVSxDQUFDLElBQUksQ0FBQyxHQUFHO1lBQ2YsSUFBSSxFQUFFO2dCQUNGLFdBQVcsRUFBRSxVQUFVLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxXQUFXO2dCQUMzQyxNQUFNLEVBQUUsY0FBYyxDQUFDLE1BQU07Z0JBQzdCLFlBQVksRUFBRSxVQUFVLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxZQUFZO2dCQUM3QyxjQUFjLEVBQUUsVUFBVSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsY0FBYztnQkFDakQsZ0JBQWdCLEVBQUUsVUFBVSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsZ0JBQWdCO2FBQ3hEO1lBQ0QsSUFBSSxFQUFFO2dCQUNGLEtBQUssRUFBRSxVQUFVLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxLQUFLO2dCQUMvQixZQUFZLEVBQUUsVUFBVSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsWUFBWTtnQkFDN0MsV0FBVyxFQUFFLFVBQVUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVc7Z0JBQzNDLFlBQVksRUFBRSxjQUFjLENBQUMsWUFBWTtnQkFDekMsYUFBYSxFQUFFLGNBQWMsQ0FBQyxhQUFhO2dCQUMzQyxTQUFTLEVBQUUsY0FBYyxDQUFDLFNBQVM7Z0JBQ25DLFVBQVUsRUFBRSxjQUFjLENBQUMsVUFBVTthQUN4QztTQUNKLENBQUM7S0FDTDtBQUNMLENBQUM7QUFFRCxNQUFNLFVBQVUsY0FBYyxDQUFDLElBQVk7SUFDdkMsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUU7UUFDOUIsTUFBTSxJQUFJLEtBQUssQ0FBQyx5Q0FBeUMsQ0FBQyxDQUFDO0tBQzlEO1NBQU0sSUFBSSxVQUFVLENBQUMsSUFBSSxDQUFDLEVBQUU7UUFDekIsT0FBTyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUM7S0FDM0I7U0FBTTtRQUNILE1BQU0sSUFBSSxLQUFLLENBQUMsZ0NBQWdDLENBQUMsQ0FBQztLQUNyRDtBQUNMLENBQUMiLCJmaWxlIjoic3JjL2Zvcm1hdHRlci1sYW5ndWFnZS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBUZXh0Rm9ybWF0dGVyRW5nbGlzaCBmcm9tIFwiLi90ZXh0LWZvcm1hdHRpbmctZW4uanNcIjtcclxuaW1wb3J0IERhdGVGb3JtYXR0ZXJFbmdsaXNoIGZyb20gXCIuL2RhdGUtZm9ybWF0dGluZy1lbi5qc1wiO1xyXG5pbXBvcnQgVGV4dEZvcm1hdHRlckZyZW5jaCBmcm9tIFwiLi90ZXh0LWZvcm1hdHRpbmctZnIuanNcIjtcclxuaW1wb3J0IERhdGVGb3JtYXR0ZXJGcmVuY2ggZnJvbSBcIi4vZGF0ZS1mb3JtYXR0aW5nLWZyLmpzXCI7XHJcblxyXG4vKipcclxuICogVXNlZCB3aGVuIGZvcm1hdHRpbmcgbnVtZXJpYyB2YWx1ZXMuXHJcbiAqIHR5cGUgY2FuIGJlIG9uZSBvZiBcIm51bWJlclwiLCBcImN1cnJlbmN5XCIsIG9yIFwicGVyY2VudGFnZVwiLlxyXG4gKiBsYW5nIHNob3VsZCBiZSBhIHR3byBjaGFyYWN0ZXIgSVNPIGxhbmd1YWdlIGNvZGUgY29ycmVzcG9uZGluZyB0byBhIHJlZ2lzdGVyZWQgb3IgZGVmYXVsdCBsYW5ndWFnZS5cclxuICogZGVjUGxhY2VzIGlzIHRoZSBudW1iZXIgb2YgZGVjaW1hbCBwbGFjZXMgdG8gcm91bmQgdG8uXHJcbiAqIGN1cnJlbmN5U3ltYm9sIGlzIHRoZSBzeW1ib2wgdXNlZCB3aGVuIGZvcm1hdHRpbmcgY3VycmVuY2llc1xyXG4gKi9cclxuZXhwb3J0IGludGVyZmFjZSBUZXh0Rm9ybWF0T3B0aW9ucyB7XHJcbiAgICB0eXBlPzogXCJudW1iZXJcIiB8IFwiY3VycmVuY3lcIiB8IFwicGVyY2VudGFnZVwiO1xyXG4gICAgbGFuZz86IHN0cmluZztcclxuICAgIGRlY1BsYWNlcz86IG51bWJlcjtcclxuICAgIGN1cnJlbmN5U3ltYm9sPzogc3RyaW5nO1xyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIEZvcm1hdHRlclR5cGVzIHtcclxuICAgIFtrZXk6IHN0cmluZ106IChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucykgPT4gc3RyaW5nO1xyXG59XHJcblxyXG4vKipcclxuICogVGhlIGZ1bmN0aW9ucyB1c2VkIGZvciBmb3JtYXR0aW5nIG51bWJlcnNcclxuICovXHJcbmV4cG9ydCBpbnRlcmZhY2UgVGV4dEZvcm1hdHRlciB7XHJcbiAgICBwYXJzZU51bWJlcihzdHI6IHN0cmluZyk6IG51bWJlcjtcclxuICAgIGZvcm1hdChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZztcclxuICAgIGZvcm1hdE51bWJlcihuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZzsgLy8gU2FtZSBhcyBmb3JtYXQoKSwgYnV0IG9wdGlvbnMudHlwZSA9ICdudW1iZXInXHJcbiAgICBmb3JtYXRDdXJyZW5jeShuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZzsgLy8gU2FtZSBhcyBmb3JtYXQoKSwgYnV0IG9wdGlvbnMudHlwZSA9ICdjdXJyZW5jeSdcclxuICAgIGZvcm1hdFBlcmNlbnRhZ2UobjogbnVtYmVyLCBvcHRpb25zPzogVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmc7IC8vIFNhbWUgYXMgZm9ybWF0KCksIGJ1dCBvcHRpb25zLnR5cGUgPSAncGVyY2VudGFnZSdcclxufVxyXG5cclxuLyoqXHJcbiAqIFRoZSBmdW5jdGlvbnMgdXNlZCBmb3IgZm9ybWF0dGluZyBkYXRlc1xyXG4gKi9cclxuZXhwb3J0IGludGVyZmFjZSBEYXRlRm9ybWF0dGVyIHtcclxuICAgIHRvZGF5KCk6IERhdGU7XHJcbiAgICBnZXRNb250aERheXMoZGF0ZTogRGF0ZSB8IG51bWJlciwgeWVhcjogbnVtYmVyKTogbnVtYmVyO1xyXG4gICAgaXNWYWxpZERhdGUoeWVhcjogbnVtYmVyLCBtb250aDogbnVtYmVyLCBkYXk6IG51bWJlcik6IGJvb2xlYW47XHJcbiAgICBnZXRNb250aE5hbWUoZGF0ZTogRGF0ZSB8IG51bWJlciwgYWJicmV2aWF0ZWQ6IGJvb2xlYW4pOiBzdHJpbmc7XHJcbiAgICBnZXREYXRlU3VmZml4KGRhdGU6IERhdGUgfCBudW1iZXIpOiBzdHJpbmc7XHJcbiAgICBwYXJzZURhdGUoc3RyOiBzdHJpbmcsIGZvcm1hdDogc3RyaW5nKTogRGF0ZTtcclxuICAgIGZvcm1hdERhdGUoZGF0ZTogRGF0ZSwgZm9ybWF0OiBzdHJpbmcpOiBzdHJpbmc7XHJcbn1cclxuXHJcbmludGVyZmFjZSBGb3JtYXR0ZXJUeXBlIHtcclxuICAgIHRleHQ6IFRleHRGb3JtYXR0ZXI7XHJcbiAgICBkYXRlOiBEYXRlRm9ybWF0dGVyO1xyXG59XHJcblxyXG5pbnRlcmZhY2UgTGFuZ01vZHVsZSB7XHJcbiAgICBba2V5OiBzdHJpbmddOiBGb3JtYXR0ZXJUeXBlO1xyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIEZvcm1hdHRlckxhbmd1YWdlIHtcclxuICAgIGZvcm1hdChuOiBudW1iZXIsIG9wdGlvbnM/OiBUZXh0Rm9ybWF0T3B0aW9ucyk6IHN0cmluZztcclxuICAgIHBhcnNlRGF0ZShzdHI6IHN0cmluZywgZm9ybWF0OiBzdHJpbmcpOiBEYXRlO1xyXG4gICAgZm9ybWF0RGF0ZShkYXRlOiBEYXRlLCBmb3JtYXQ6IHN0cmluZyk6IHN0cmluZztcclxuICAgIGdldE1vbnRoTmFtZShkYXRlOiBEYXRlIHwgbnVtYmVyLCBhYmJyZXZpYXRlZDogYm9vbGVhbik6IHN0cmluZztcclxuICAgIGdldERhdGVTdWZmaXgoZGF0ZTogRGF0ZSB8IG51bWJlcik6IHN0cmluZztcclxufVxyXG5cclxuLyoqXHJcbiAqIFRha2VzIGEgbnVtYmVyIGFuZCByZXR1cm5zIGl0IGFzIGEgc3RyaW5nLCBmcm9udCBwYWRkZWQgd2l0aCB6ZXJvZXMgdXAgdG8gdGhlIHJlcXVpc2l0ZSBudW1iZXIgb2YgZGlnaXRzLlxyXG4gKiBAcGFyYW0gbnVtYmVyIC0gTnVtYmVyIHRvIGJlIHBhZGRlZC5cclxuICogQHBhcmFtIGRpZ2l0cyAtIFRvdGFsIG51bWJlciBvZiBkaWdpdHMgZm9yIHRoZSBvdXRwdXQuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gcGFkV2l0aFplcm9lcyhudW1iZXI6IG51bWJlciwgZGlnaXRzID0gMik6IHN0cmluZyB7XHJcbiAgICBjb25zdCBvdXRwdXQgPSBudW1iZXIudG9TdHJpbmcoKTtcclxuICAgIGNvbnN0IHplcm9lczogc3RyaW5nW10gPSBbXTtcclxuICAgIGZvciAobGV0IGkgPSBvdXRwdXQubGVuZ3RoOyBpIDwgZGlnaXRzOyBpKyspIHtcclxuICAgICAgICB6ZXJvZXMucHVzaChcIjBcIik7XHJcbiAgICB9XHJcbiAgICBjb25zdCB6ZXJvU3RyaW5nID0gemVyb2VzLmpvaW4oXCJcIik7XHJcbiAgICByZXR1cm4gemVyb1N0cmluZyArIG91dHB1dDtcclxufVxyXG5cclxuY29uc3QgbGFuZ01vZHVsZTogTGFuZ01vZHVsZSA9IHtcclxuICAgIGVuOiB7XHJcbiAgICAgICAgdGV4dDogbmV3IFRleHRGb3JtYXR0ZXJFbmdsaXNoKCksXHJcbiAgICAgICAgZGF0ZTogbmV3IERhdGVGb3JtYXR0ZXJFbmdsaXNoKCksXHJcbiAgICB9LFxyXG4gICAgZnI6IHtcclxuICAgICAgICB0ZXh0OiBuZXcgVGV4dEZvcm1hdHRlckZyZW5jaCgpLFxyXG4gICAgICAgIGRhdGU6IG5ldyBEYXRlRm9ybWF0dGVyRnJlbmNoKCksXHJcbiAgICB9LFxyXG59O1xyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGdldExhbmdNb2R1bGUob3B0aW9ucz86IFRleHRGb3JtYXRPcHRpb25zKTogRm9ybWF0dGVyVHlwZSB7XHJcbiAgICBpZiAodHlwZW9mIG9wdGlvbnMgIT09IFwidW5kZWZpbmVkXCIpIHtcclxuICAgICAgICBpZiAobGFuZ01vZHVsZVtvcHRpb25zLmxhbmddKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBsYW5nTW9kdWxlW29wdGlvbnMubGFuZ107XHJcbiAgICAgICAgfSBlbHNlIHRocm93IG5ldyBFcnJvcihcIkVycm9yOiBpbnZhbGlkIGxhbmd1YWdlXCIpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICBjb25zdCBkb2NMYW5nID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50Lmxhbmc7XHJcbiAgICAgICAgaWYgKGxhbmdNb2R1bGVbZG9jTGFuZ10pIHtcclxuICAgICAgICAgICAgcmV0dXJuIGxhbmdNb2R1bGVbZG9jTGFuZ107XHJcbiAgICAgICAgfSBlbHNlIHRocm93IG5ldyBFcnJvcihcIkVycm9yOiBpbnZhbGlkIGxhbmd1YWdlXCIpO1xyXG4gICAgfVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJMYW5ndWFnZShsYW5nOiBzdHJpbmcsIGltcGxlbWVudGF0aW9uOiBGb3JtYXR0ZXJMYW5ndWFnZSk6IHZvaWQge1xyXG4gICAgLy8gY2hlY2sgaWYgbGFuZ3VhZ2UgYWxyZWFkeSBleGlzdHMgb3IgaXMgcmVnaXN0ZXJlZFxyXG4gICAgaWYgKGxhbmdNb2R1bGVbbGFuZ10pIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJFcnJvcjogY2Fubm90IG92ZXJyaWRlIGFuIGV4aXN0aW5nIGxhbmd1YWdlXCIpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICBsYW5nTW9kdWxlW2xhbmddID0ge1xyXG4gICAgICAgICAgICB0ZXh0OiB7XHJcbiAgICAgICAgICAgICAgICBwYXJzZU51bWJlcjogbGFuZ01vZHVsZS5lbi50ZXh0LnBhcnNlTnVtYmVyLFxyXG4gICAgICAgICAgICAgICAgZm9ybWF0OiBpbXBsZW1lbnRhdGlvbi5mb3JtYXQsXHJcbiAgICAgICAgICAgICAgICBmb3JtYXROdW1iZXI6IGxhbmdNb2R1bGUuZW4udGV4dC5mb3JtYXROdW1iZXIsXHJcbiAgICAgICAgICAgICAgICBmb3JtYXRDdXJyZW5jeTogbGFuZ01vZHVsZS5lbi50ZXh0LmZvcm1hdEN1cnJlbmN5LFxyXG4gICAgICAgICAgICAgICAgZm9ybWF0UGVyY2VudGFnZTogbGFuZ01vZHVsZS5lbi50ZXh0LmZvcm1hdFBlcmNlbnRhZ2UsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIGRhdGU6IHtcclxuICAgICAgICAgICAgICAgIHRvZGF5OiBsYW5nTW9kdWxlLmVuLmRhdGUudG9kYXksXHJcbiAgICAgICAgICAgICAgICBnZXRNb250aERheXM6IGxhbmdNb2R1bGUuZW4uZGF0ZS5nZXRNb250aERheXMsXHJcbiAgICAgICAgICAgICAgICBpc1ZhbGlkRGF0ZTogbGFuZ01vZHVsZS5lbi5kYXRlLmlzVmFsaWREYXRlLFxyXG4gICAgICAgICAgICAgICAgZ2V0TW9udGhOYW1lOiBpbXBsZW1lbnRhdGlvbi5nZXRNb250aE5hbWUsXHJcbiAgICAgICAgICAgICAgICBnZXREYXRlU3VmZml4OiBpbXBsZW1lbnRhdGlvbi5nZXREYXRlU3VmZml4LFxyXG4gICAgICAgICAgICAgICAgcGFyc2VEYXRlOiBpbXBsZW1lbnRhdGlvbi5wYXJzZURhdGUsXHJcbiAgICAgICAgICAgICAgICBmb3JtYXREYXRlOiBpbXBsZW1lbnRhdGlvbi5mb3JtYXREYXRlLFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgIH07XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiByZW1vdmVMYW5ndWFnZShsYW5nOiBzdHJpbmcpOiB2b2lkIHtcclxuICAgIGlmIChsYW5nID09IFwiZW5cIiB8fCBsYW5nID09IFwiZnJcIikge1xyXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkVycm9yOiBjYW5ub3QgZGVsZXRlIGEgZGVmYXVsdCBsYW5ndWFnZVwiKTtcclxuICAgIH0gZWxzZSBpZiAobGFuZ01vZHVsZVtsYW5nXSkge1xyXG4gICAgICAgIGRlbGV0ZSBsYW5nTW9kdWxlW2xhbmddO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJFcnJvcjogbGFuZ3VhZ2UgZG9lcyBub3QgZXhpc3RcIik7XHJcbiAgICB9XHJcbn1cclxuIl19

        Object.defineProperties(exports, {
            padWithZeroes: {
                value: padWithZeroes,
                enumerable: true
            },
            getLangModule: {
                value: getLangModule,
                enumerable: true
            },
            registerLanguage: {
                value: registerLanguage,
                enumerable: true
            },
            removeLanguage: {
                value: removeLanguage,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/formatting", ["@rmlibrary/formatting/src/index.js"], function(d) {
        return d;
    });
    define("@rmlibrary/formatting/src/index.js", function(require, exports, module) {
        var formatterlanguagejs = require("./formatter-language.js")
        /**
         * Generic formatting function, takes in a number and formats it as per the inputted options.
         * @param n Number to be formatted.
         * @param options Optional object determining how the number is formatted. See [[TextFormatOptions]] for more details.
         */
        function format(n, options) {
            return formatterlanguagejs.getLangModule(options).text.format(n, options);
        }
        /**
         * Takes in a number and formats it as a number (adding thousands separators).
         * @param n Number to be formatted.
         * @param options Optional object determing additional formatting options. Type is defaulted to "number".
         */
        function formatNumber(n, options) {
            return formatterlanguagejs.getLangModule(options).text.formatNumber(n, options);
        }
        /**
         * Takes in a number and formats it as a currency (adding currency symbol).
         * @param n Number to be formatted.
         * @param options Optional object determing additional formatting options. Type is defaulted to "currency". Currency symbol is defaulted to "$".
         */
        function formatCurrency(n, options) {
            return formatterlanguagejs.getLangModule(options).text.formatCurrency(n, options);
        }
        /**
         * Takes in a number and formats it as a percentage (adding a "%" to the end of it)
         * @param n Number to be formatted.
         * @param options Optional object determing additional formatting options. Type is defaulted to "percentage".
         */
        function formatPercentage(n, options) {
            return formatterlanguagejs.getLangModule(options).text.formatPercentage(n, options);
        }
        /**
         * Takes in a string and parses a number from it
         * @param numStr String to be parsed
         * @param options Used to determine language only
         */
        function parseNumber(numStr, options) {
            return formatterlanguagejs.getLangModule(options).text.parseNumber(numStr);
        }
        /**
         * Returns the current date as a Date object
         */
        function today() {
            return new Date();
        }
        /**
         * Takes in a value for the month and year or Date object and returns the number of days in that month.
         * @param date A Date object or a number (0-11) for the month number.
         * @param year Optional, the year in question. Defaults to the current year.
         * @param lang The formatter-language to be used.
         */
        function getMonthDays(date, year, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.getMonthDays(date, year);
        }
        /**
         * Takes in a year, month and day, returns true if the inputted values are a valid date.
         * @param year The year of the date to be validated
         * @param month The month of the date to be validated
         * @param day The day of the date to be validated
         * @param lang The formatter-language to be used.
         */
        function isValidDate(year, month, day, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.isValidDate(year, month, day);
        }
        /**
         * Takes in a numeric value for the month or a Date object and returns the name of that month, abbreviated or full.
         * @param date A Date object or a number (0-11) for the month number.
         * @param abbreviated A boolean for whether to return the month abbreviation or the full month name.
         * @param lang The formatter-language to be used.
         */
        function getMonthName(date, abbreviated, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.getMonthName(date, abbreviated);
        }
        /**
         * Takes in a value for the day or a Date object and returns the suffix for that day number.
         * @param date A value for the day (1-31) or a Date object
         * @param lang The formatter-language to be used.
         */
        function getDateSuffix(date, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.getDateSuffix(date);
        }
        /**
         * Takes in a string representing a written date and the format of the date, and returns the corresponding Date object.
         * @param str A string containing a written date that matches the format input.
         * @param format A string containing the matching format the str input is entered in.
         * @param lang The formatter-language to be used.
         */
        function parseDate(str, format, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.parseDate(str, format);
        }
        /**
         * Takes in a Date object and a format string, and returns a corresponding string with the formatted date.
         * @param date A Date object.
         * @param format A string containing the format for the date to be outputted in.
         * @param lang The formatter-language to be used.
         */
        function formatDate(date, format, lang) {
            return formatterlanguagejs.getLangModule({
                lang: lang
            }).date.formatDate(date, format);
        }
        /**
         * Takes in a language code and 5 functions, and registers a new language for local formatting use.
         * @param lang The name of the new language to be registered (preferably a 2 character ISO language code)
         * @param implementation The needed functions to register a new language. See [[FormatterLanguage]] for more details.
         */
        function registerLanguage(lang, implementation) {
            formatterlanguagejs.registerLanguage(lang, implementation);
        }
        /**
         * Takes in the name of a registered language to be removed from the local formatting library.
         * @param lang The name of the language to be removed. English ("en") and French ("fr") cannot be removed.
         */
        function removeLanguage(lang) {
            formatterlanguagejs.removeLanguage(lang);
        }
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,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LEVBQUUsSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsRUFBRSxNQUFNLENBQUMsQ0FBQztBQUMvRSxDQUFDO0FBRUQ7Ozs7O0dBS0c7QUFDSCxNQUFNLFVBQVUsVUFBVSxDQUFDLElBQVUsRUFBRSxNQUFjLEVBQUUsSUFBYTtJQUNoRSxPQUFPLFNBQVMsQ0FBQyxhQUFhLENBQUMsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksRUFBRSxNQUFNLENBQUMsQ0FBQztBQUNqRixDQUFDO0FBRUQ7Ozs7R0FJRztBQUNILE1BQU0sVUFBVSxnQkFBZ0IsQ0FBQyxJQUFZLEVBQUUsY0FBMkM7SUFDdEYsU0FBUyxDQUFDLGdCQUFnQixDQUFDLElBQUksRUFBRSxjQUFjLENBQUMsQ0FBQztBQUNyRCxDQUFDO0FBRUQ7OztHQUdHO0FBQ0gsTUFBTSxVQUFVLGNBQWMsQ0FBQyxJQUFZO0lBQ3ZDLFNBQVMsQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUM7QUFDbkMsQ0FBQyIsImZpbGUiOiJzcmMvaW5kZXguanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgKiBhcyBmb3JtYXR0ZXIgZnJvbSBcIi4vZm9ybWF0dGVyLWxhbmd1YWdlLmpzXCI7XHJcblxyXG4vKipcclxuICogR2VuZXJpYyBmb3JtYXR0aW5nIGZ1bmN0aW9uLCB0YWtlcyBpbiBhIG51bWJlciBhbmQgZm9ybWF0cyBpdCBhcyBwZXIgdGhlIGlucHV0dGVkIG9wdGlvbnMuXHJcbiAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAqIEBwYXJhbSBvcHRpb25zIE9wdGlvbmFsIG9iamVjdCBkZXRlcm1pbmluZyBob3cgdGhlIG51bWJlciBpcyBmb3JtYXR0ZWQuIFNlZSBbW1RleHRGb3JtYXRPcHRpb25zXV0gZm9yIG1vcmUgZGV0YWlscy5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXQobjogbnVtYmVyLCBvcHRpb25zPzogZm9ybWF0dGVyLlRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBmb3JtYXR0ZXIuZ2V0TGFuZ01vZHVsZShvcHRpb25zKS50ZXh0LmZvcm1hdChuLCBvcHRpb25zKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIFRha2VzIGluIGEgbnVtYmVyIGFuZCBmb3JtYXRzIGl0IGFzIGEgbnVtYmVyIChhZGRpbmcgdGhvdXNhbmRzIHNlcGFyYXRvcnMpLlxyXG4gKiBAcGFyYW0gbiBOdW1iZXIgdG8gYmUgZm9ybWF0dGVkLlxyXG4gKiBAcGFyYW0gb3B0aW9ucyBPcHRpb25hbCBvYmplY3QgZGV0ZXJtaW5nIGFkZGl0aW9uYWwgZm9ybWF0dGluZyBvcHRpb25zLiBUeXBlIGlzIGRlZmF1bHRlZCB0byBcIm51bWJlclwiLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdE51bWJlcihuOiBudW1iZXIsIG9wdGlvbnM/OiBmb3JtYXR0ZXIuVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGZvcm1hdHRlci5nZXRMYW5nTW9kdWxlKG9wdGlvbnMpLnRleHQuZm9ybWF0TnVtYmVyKG4sIG9wdGlvbnMpO1xyXG59XHJcblxyXG4vKipcclxuICogVGFrZXMgaW4gYSBudW1iZXIgYW5kIGZvcm1hdHMgaXQgYXMgYSBjdXJyZW5jeSAoYWRkaW5nIGN1cnJlbmN5IHN5bWJvbCkuXHJcbiAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAqIEBwYXJhbSBvcHRpb25zIE9wdGlvbmFsIG9iamVjdCBkZXRlcm1pbmcgYWRkaXRpb25hbCBmb3JtYXR0aW5nIG9wdGlvbnMuIFR5cGUgaXMgZGVmYXVsdGVkIHRvIFwiY3VycmVuY3lcIi4gQ3VycmVuY3kgc3ltYm9sIGlzIGRlZmF1bHRlZCB0byBcIiRcIi5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRDdXJyZW5jeShuOiBudW1iZXIsIG9wdGlvbnM/OiBmb3JtYXR0ZXIuVGV4dEZvcm1hdE9wdGlvbnMpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGZvcm1hdHRlci5nZXRMYW5nTW9kdWxlKG9wdGlvbnMpLnRleHQuZm9ybWF0Q3VycmVuY3kobiwgb3B0aW9ucyk7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBUYWtlcyBpbiBhIG51bWJlciBhbmQgZm9ybWF0cyBpdCBhcyBhIHBlcmNlbnRhZ2UgKGFkZGluZyBhIFwiJVwiIHRvIHRoZSBlbmQgb2YgaXQpXHJcbiAqIEBwYXJhbSBuIE51bWJlciB0byBiZSBmb3JtYXR0ZWQuXHJcbiAqIEBwYXJhbSBvcHRpb25zIE9wdGlvbmFsIG9iamVjdCBkZXRlcm1pbmcgYWRkaXRpb25hbCBmb3JtYXR0aW5nIG9wdGlvbnMuIFR5cGUgaXMgZGVmYXVsdGVkIHRvIFwicGVyY2VudGFnZVwiLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdFBlcmNlbnRhZ2UobjogbnVtYmVyLCBvcHRpb25zPzogZm9ybWF0dGVyLlRleHRGb3JtYXRPcHRpb25zKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBmb3JtYXR0ZXIuZ2V0TGFuZ01vZHVsZShvcHRpb25zKS50ZXh0LmZvcm1hdFBlcmNlbnRhZ2Uobiwgb3B0aW9ucyk7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBUYWtlcyBpbiBhIHN0cmluZyBhbmQgcGFyc2VzIGEgbnVtYmVyIGZyb20gaXRcclxuICogQHBhcmFtIG51bVN0ciBTdHJpbmcgdG8gYmUgcGFyc2VkXHJcbiAqIEBwYXJhbSBvcHRpb25zIFVzZWQgdG8gZGV0ZXJtaW5lIGxhbmd1YWdlIG9ubHlcclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBwYXJzZU51bWJlcihudW1TdHI6IHN0cmluZywgb3B0aW9ucz86IGZvcm1hdHRlci5UZXh0Rm9ybWF0T3B0aW9ucyk6IG51bWJlciB7XHJcbiAgICByZXR1cm4gZm9ybWF0dGVyLmdldExhbmdNb2R1bGUob3B0aW9ucykudGV4dC5wYXJzZU51bWJlcihudW1TdHIpO1xyXG59XHJcblxyXG4vKipcclxuICogUmV0dXJucyB0aGUgY3VycmVudCBkYXRlIGFzIGEgRGF0ZSBvYmplY3RcclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiB0b2RheSgpOiBEYXRlIHtcclxuICAgIHJldHVybiBuZXcgRGF0ZSgpO1xyXG59XHJcblxyXG4vKipcclxuICogVGFrZXMgaW4gYSB2YWx1ZSBmb3IgdGhlIG1vbnRoIGFuZCB5ZWFyIG9yIERhdGUgb2JqZWN0IGFuZCByZXR1cm5zIHRoZSBudW1iZXIgb2YgZGF5cyBpbiB0aGF0IG1vbnRoLlxyXG4gKiBAcGFyYW0gZGF0ZSBBIERhdGUgb2JqZWN0IG9yIGEgbnVtYmVyICgwLTExKSBmb3IgdGhlIG1vbnRoIG51bWJlci5cclxuICogQHBhcmFtIHllYXIgT3B0aW9uYWwsIHRoZSB5ZWFyIGluIHF1ZXN0aW9uLiBEZWZhdWx0cyB0byB0aGUgY3VycmVudCB5ZWFyLlxyXG4gKiBAcGFyYW0gbGFuZyBUaGUgZm9ybWF0dGVyLWxhbmd1YWdlIHRvIGJlIHVzZWQuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZ2V0TW9udGhEYXlzKGRhdGU6IERhdGUgfCBudW1iZXIsIHllYXI/OiBudW1iZXIsIGxhbmc/OiBzdHJpbmcpOiBudW1iZXIge1xyXG4gICAgcmV0dXJuIGZvcm1hdHRlci5nZXRMYW5nTW9kdWxlKHsgbGFuZzogbGFuZyB9KS5kYXRlLmdldE1vbnRoRGF5cyhkYXRlLCB5ZWFyKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIFRha2VzIGluIGEgeWVhciwgbW9udGggYW5kIGRheSwgcmV0dXJucyB0cnVlIGlmIHRoZSBpbnB1dHRlZCB2YWx1ZXMgYXJlIGEgdmFsaWQgZGF0ZS5cclxuICogQHBhcmFtIHllYXIgVGhlIHllYXIgb2YgdGhlIGRhdGUgdG8gYmUgdmFsaWRhdGVkXHJcbiAqIEBwYXJhbSBtb250aCBUaGUgbW9udGggb2YgdGhlIGRhdGUgdG8gYmUgdmFsaWRhdGVkXHJcbiAqIEBwYXJhbSBkYXkgVGhlIGRheSBvZiB0aGUgZGF0ZSB0byBiZSB2YWxpZGF0ZWRcclxuICogQHBhcmFtIGxhbmcgVGhlIGZvcm1hdHRlci1sYW5ndWFnZSB0byBiZSB1c2VkLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGlzVmFsaWREYXRlKHllYXI6IG51bWJlciwgbW9udGg6IG51bWJlciwgZGF5OiBudW1iZXIsIGxhbmc/OiBzdHJpbmcpOiBib29sZWFuIHtcclxuICAgIHJldHVybiBmb3JtYXR0ZXIuZ2V0TGFuZ01vZHVsZSh7IGxhbmc6IGxhbmcgfSkuZGF0ZS5pc1ZhbGlkRGF0ZSh5ZWFyLCBtb250aCwgZGF5KTtcclxufVxyXG5cclxuLyoqXHJcbiAqIFRha2VzIGluIGEgbnVtZXJpYyB2YWx1ZSBmb3IgdGhlIG1vbnRoIG9yIGEgRGF0ZSBvYmplY3QgYW5kIHJldHVybnMgdGhlIG5hbWUgb2YgdGhhdCBtb250aCwgYWJicmV2aWF0ZWQgb3IgZnVsbC5cclxuICogQHBhcmFtIGRhdGUgQSBEYXRlIG9iamVjdCBvciBhIG51bWJlciAoMC0xMSkgZm9yIHRoZSBtb250aCBudW1iZXIuXHJcbiAqIEBwYXJhbSBhYmJyZXZpYXRlZCBBIGJvb2xlYW4gZm9yIHdoZXRoZXIgdG8gcmV0dXJuIHRoZSBtb250aCBhYmJyZXZpYXRpb24gb3IgdGhlIGZ1bGwgbW9udGggbmFtZS5cclxuICogQHBhcmFtIGxhbmcgVGhlIGZvcm1hdHRlci1sYW5ndWFnZSB0byBiZSB1c2VkLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGdldE1vbnRoTmFtZShkYXRlOiBEYXRlIHwgbnVtYmVyLCBhYmJyZXZpYXRlZD86IGJvb2xlYW4sIGxhbmc/OiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGZvcm1hdHRlci5nZXRMYW5nTW9kdWxlKHsgbGFuZzogbGFuZyB9KS5kYXRlLmdldE1vbnRoTmFtZShkYXRlLCBhYmJyZXZpYXRlZCk7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBUYWtlcyBpbiBhIHZhbHVlIGZvciB0aGUgZGF5IG9yIGEgRGF0ZSBvYmplY3QgYW5kIHJldHVybnMgdGhlIHN1ZmZpeCBmb3IgdGhhdCBkYXkgbnVtYmVyLlxyXG4gKiBAcGFyYW0gZGF0ZSBBIHZhbHVlIGZvciB0aGUgZGF5ICgxLTMxKSBvciBhIERhdGUgb2JqZWN0XHJcbiAqIEBwYXJhbSBsYW5nIFRoZSBmb3JtYXR0ZXItbGFuZ3VhZ2UgdG8gYmUgdXNlZC5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBnZXREYXRlU3VmZml4KGRhdGU6IERhdGUgfCBudW1iZXIsIGxhbmc/OiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGZvcm1hdHRlci5nZXRMYW5nTW9kdWxlKHsgbGFuZzogbGFuZyB9KS5kYXRlLmdldERhdGVTdWZmaXgoZGF0ZSk7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBUYWtlcyBpbiBhIHN0cmluZyByZXByZXNlbnRpbmcgYSB3cml0dGVuIGRhdGUgYW5kIHRoZSBmb3JtYXQgb2YgdGhlIGRhdGUsIGFuZCByZXR1cm5zIHRoZSBjb3JyZXNwb25kaW5nIERhdGUgb2JqZWN0LlxyXG4gKiBAcGFyYW0gc3RyIEEgc3RyaW5nIGNvbnRhaW5pbmcgYSB3cml0dGVuIGRhdGUgdGhhdCBtYXRjaGVzIHRoZSBmb3JtYXQgaW5wdXQuXHJcbiAqIEBwYXJhbSBmb3JtYXQgQSBzdHJpbmcgY29udGFpbmluZyB0aGUgbWF0Y2hpbmcgZm9ybWF0IHRoZSBzdHIgaW5wdXQgaXMgZW50ZXJlZCBpbi5cclxuICogQHBhcmFtIGxhbmcgVGhlIGZvcm1hdHRlci1sYW5ndWFnZSB0byBiZSB1c2VkLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlRGF0ZShzdHI6IHN0cmluZywgZm9ybWF0OiBzdHJpbmcsIGxhbmc/OiBzdHJpbmcpOiBEYXRlIHtcclxuICAgIHJldHVybiBmb3JtYXR0ZXIuZ2V0TGFuZ01vZHVsZSh7IGxhbmc6IGxhbmcgfSkuZGF0ZS5wYXJzZURhdGUoc3RyLCBmb3JtYXQpO1xyXG59XHJcblxyXG4vKipcclxuICogVGFrZXMgaW4gYSBEYXRlIG9iamVjdCBhbmQgYSBmb3JtYXQgc3RyaW5nLCBhbmQgcmV0dXJucyBhIGNvcnJlc3BvbmRpbmcgc3RyaW5nIHdpdGggdGhlIGZvcm1hdHRlZCBkYXRlLlxyXG4gKiBAcGFyYW0gZGF0ZSBBIERhdGUgb2JqZWN0LlxyXG4gKiBAcGFyYW0gZm9ybWF0IEEgc3RyaW5nIGNvbnRhaW5pbmcgdGhlIGZvcm1hdCBmb3IgdGhlIGRhdGUgdG8gYmUgb3V0cHV0dGVkIGluLlxyXG4gKiBAcGFyYW0gbGFuZyBUaGUgZm9ybWF0dGVyLWxhbmd1YWdlIHRvIGJlIHVzZWQuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0RGF0ZShkYXRlOiBEYXRlLCBmb3JtYXQ6IHN0cmluZywgbGFuZz86IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gZm9ybWF0dGVyLmdldExhbmdNb2R1bGUoeyBsYW5nOiBsYW5nIH0pLmRhdGUuZm9ybWF0RGF0ZShkYXRlLCBmb3JtYXQpO1xyXG59XHJcblxyXG4vKipcclxuICogVGFrZXMgaW4gYSBsYW5ndWFnZSBjb2RlIGFuZCA1IGZ1bmN0aW9ucywgYW5kIHJlZ2lzdGVycyBhIG5ldyBsYW5ndWFnZSBmb3IgbG9jYWwgZm9ybWF0dGluZyB1c2UuXHJcbiAqIEBwYXJhbSBsYW5nIFRoZSBuYW1lIG9mIHRoZSBuZXcgbGFuZ3VhZ2UgdG8gYmUgcmVnaXN0ZXJlZCAocHJlZmVyYWJseSBhIDIgY2hhcmFjdGVyIElTTyBsYW5ndWFnZSBjb2RlKVxyXG4gKiBAcGFyYW0gaW1wbGVtZW50YXRpb24gVGhlIG5lZWRlZCBmdW5jdGlvbnMgdG8gcmVnaXN0ZXIgYSBuZXcgbGFuZ3VhZ2UuIFNlZSBbW0Zvcm1hdHRlckxhbmd1YWdlXV0gZm9yIG1vcmUgZGV0YWlscy5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiByZWdpc3Rlckxhbmd1YWdlKGxhbmc6IHN0cmluZywgaW1wbGVtZW50YXRpb246IGZvcm1hdHRlci5Gb3JtYXR0ZXJMYW5ndWFnZSk6IHZvaWQge1xyXG4gICAgZm9ybWF0dGVyLnJlZ2lzdGVyTGFuZ3VhZ2UobGFuZywgaW1wbGVtZW50YXRpb24pO1xyXG59XHJcblxyXG4vKipcclxuICogVGFrZXMgaW4gdGhlIG5hbWUgb2YgYSByZWdpc3RlcmVkIGxhbmd1YWdlIHRvIGJlIHJlbW92ZWQgZnJvbSB0aGUgbG9jYWwgZm9ybWF0dGluZyBsaWJyYXJ5LlxyXG4gKiBAcGFyYW0gbGFuZyBUaGUgbmFtZSBvZiB0aGUgbGFuZ3VhZ2UgdG8gYmUgcmVtb3ZlZC4gRW5nbGlzaCAoXCJlblwiKSBhbmQgRnJlbmNoIChcImZyXCIpIGNhbm5vdCBiZSByZW1vdmVkLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHJlbW92ZUxhbmd1YWdlKGxhbmc6IHN0cmluZyk6IHZvaWQge1xyXG4gICAgZm9ybWF0dGVyLnJlbW92ZUxhbmd1YWdlKGxhbmcpO1xyXG59XHJcbiJdfQ==


        window.format = format;
        window.formatNumber = formatNumber;
        window.formatCurrency = formatCurrency;
        window.formatPercentage = formatPercentage;
        window.parseNumber = parseNumber;
        window.today = today;
        window.getMonthDays = getMonthDays;
        window.isValidDate = isValidDate;
        window.getMonthName = getMonthName;
        window.getDateSuffix = getDateSuffix;
        window.parseDate = parseDate;
        window.formatDate = formatDate;
        window.registerLanguage = registerLanguage;
        window.removeLanguage = removeLanguage;

        Object.defineProperties(exports, {
            format: {
                value: format,
                enumerable: true
            },
            formatNumber: {
                value: formatNumber,
                enumerable: true
            },
            formatCurrency: {
                value: formatCurrency,
                enumerable: true
            },
            formatPercentage: {
                value: formatPercentage,
                enumerable: true
            },
            parseNumber: {
                value: parseNumber,
                enumerable: true
            },
            today: {
                value: today,
                enumerable: true
            },
            getMonthDays: {
                value: getMonthDays,
                enumerable: true
            },
            isValidDate: {
                value: isValidDate,
                enumerable: true
            },
            getMonthName: {
                value: getMonthName,
                enumerable: true
            },
            getDateSuffix: {
                value: getDateSuffix,
                enumerable: true
            },
            parseDate: {
                value: parseDate,
                enumerable: true
            },
            formatDate: {
                value: formatDate,
                enumerable: true
            },
            registerLanguage: {
                value: registerLanguage,
                enumerable: true
            },
            removeLanguage: {
                value: removeLanguage,
                enumerable: true
            }
        });
    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/field.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFNode = require("./node");

        var savedValues = {
            "total-pages": 1
        };
        var fieldFunctions = {
            page: function(pdf) {
                return pdf.doc.internal.getCurrentPageInfo().pageNumber;
            },
            "total-pages": function() {
                return savedValues["total-pages"];
            }
        };

        function PDFFieldNode(tagName, pseudo, parent, content, styles, attributes) {
            PDFNode.apply(this, arguments);

            this.fieldName = attributes.name;
        }
        rmUtil.inherits(PDFFieldNode, PDFNode);

        PDFFieldNode.prototype.setChildren = function(children) {
            if (children.length === 0) {
                this.content = "";
            } else if (children.length === 1 && typeof children[0].content === "string") {
                this.content = children[0].content;
            } else {
                throw new TypeError("<pdf-field> can only have text content!");
            }
        };

        PDFFieldNode.prototype.generate = function(pdf) {
            var ret = PDFNode.prototype.generate.call(this, pdf);
            var retText = ret.text;
            var that = this;

            Object.defineProperty(ret, "text", {
                get: function() {
                    try {
                        var ret = fieldFunctions[that.fieldName](pdf);
                        if (typeof ret === "undefined" || (!ret && typeof ret === "object")) {
                            return retText;
                        }
                        return ret.toString();
                    } catch (e) {
                        return retText;
                    }
                },
                set: function() {}
            });

            return ret;
        };

        PDFFieldNode.setValue = function(key, value) {
            savedValues[key] = value;
        };

        PDFFieldNode.define = function(name, fn) {
            fieldFunctions[name] = fn;
        };

        module.exports = PDFFieldNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/util.js", ['require', 'exports', 'module'], function(require, exports, module) {
        try {
            // Source: https://developer.mozilla.org/en/docs/Web/API/Element/matches
            // Public Domain
            /* eslint-disable no-undef */
            if (!Element.prototype.matches) {
                Element.prototype.matches =
                    Element.prototype.matchesSelector ||
                    Element.prototype.mozMatchesSelector ||
                    Element.prototype.msMatchesSelector ||
                    Element.prototype.oMatchesSelector ||
                    Element.prototype.webkitMatchesSelector ||
                    function(s) {
                        var matches = (this.document || this.ownerDocument).querySelectorAll(s),
                            i = matches.length;
                        while (--i >= 0 && matches.item(i) !== this) {
                            /* Do nothing */
                        }
                        return i > -1;
                    };
            }
            /* eslint-enable no-undef */
        } catch (e) {
            // We must be in node. do nothing
        }

        function warn(message) {
            console.warn("[RM-HTML-PDF] " + message);
        }

        function textWarning(parentElem) {
            warn("<" + parentElem.tagName.toLowerCase() + "> cannot contain text.");
        }

        function childWarning(parentElem, childElem) {
            warn("<" + childElem.tagName.toLowerCase() + "> cannot be a child of <" + parentElem.tagName.toLowerCase() + ">");
        }

        var times = {};

        function trackTime(label, fn) {
            var s = new Date().getTime();
            var r = fn();
            times[label] = (times[label] || 0) + new Date().getTime() - s;
            return r;
        }

        function logTimes() {
            Object.keys(times).forEach(function(label) {
                // eslint-disable-next-line no-console
                console.log((label + ": " + (times[label])));
            });
        }

        module.exports = {
            warn: warn,
            textWarning: textWarning,
            childWarning: childWarning,
            trackTime: trackTime,
            logTimes: logTimes
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/rmlibrary_old/util.js", ['require', 'exports', 'module'], function(require, exports, module) {
        function hasOwnProperty(obj, propName) {
            return Object.prototype.hasOwnProperty.call(obj, propName);
        }

        function debounce(fn, t, immediate) {
            var timer;
            return function() {
                var thisArg = this,
                    args = arguments;
                var noTimer = !timer;

                clearTimeout(timer);
                timer = setTimeout(function() {
                    timer = null;
                    if (!immediate && typeof fn === "function") {
                        fn.apply(thisArg, args);
                    }
                }, t);

                if (immediate && noTimer && typeof fn === "function") {
                    fn.apply(thisArg, args);
                }
            };
        }

        function throttle(fn, t, immediate) {
            var lastArgs, timer;

            return function() {
                var thisArg = this,
                    args = Array.prototype.slice.call(arguments, 0),
                    noTimer = !timer;

                function timeoutFn() {
                    if (lastArgs) {
                        if (typeof fn === "function") {
                            fn.apply(thisArg, lastArgs);
                        }
                        lastArgs = null;
                        timer = setTimeout(timeoutFn, t);
                    } else {
                        timer = null;
                    }
                }

                if (!noTimer || !immediate) {
                    lastArgs = args;
                }
                if (!timer) {
                    timer = setTimeout(timeoutFn, t);
                }
                if (immediate && noTimer && typeof fn === "function") {
                    fn.apply(thisArg, args);
                }
            };
        }

        function _extend(deep, obj, obj2) {
            if (typeof obj !== "object" || typeof obj2 !== "object") {
                return;
            }

            for (var prop in obj2) {
                if (hasOwnProperty(obj2, prop)) {
                    if (deep && typeof obj2[prop] === "object") {
                        if (Array.isArray(obj2[prop])) {
                            obj[prop] = [];
                        } else {
                            obj[prop] = {};
                        }

                        _extend(deep, obj[prop], obj2[prop]);
                    } else {
                        obj[prop] = obj2[prop];
                    }
                }
            }
        }

        function extend(deep, obj) {
            var args = Array.prototype.slice.call(arguments, 0);

            if (typeof deep === "object") {
                obj = deep;
                deep = false;
                args.splice(0, 1);
            } else {
                deep = !!deep;
                args.splice(0, 2);
            }

            if (typeof obj !== "object") {
                throw new Error("Object that you are extending, must be an object");
            }
            for (var i = 0; i < args.length; i++) {
                _extend(deep, obj, args[i]);
            }

            return obj;
        }

        function formatStr(template, vars) {
            return template.replace(/\{(\w+)\}/gi, function(pattern, varName) {
                return (vars && vars[varName]) || "";
            });
        }

        function inherits(A, B) {
            var A_Proto = function() {};
            A_Proto.prototype = B.prototype;
            A.prototype = new A_Proto();
            A.prototype.constructor = A;
        }

        function cloneObj(obj) {
            var ret = {};

            for (var prop in obj) {
                if (hasOwnProperty(obj, prop)) {
                    ret[prop] = obj[prop];
                }
            }

            return ret;
        }

        function isArray(obj) {
            return Object.prototype.toString.call(obj) === "[object Array]";
        }

        function bind(fn, thisObj, args) {
            return function() {
                return fn.apply(thisObj, args || arguments);
            };
        }

        function objectCreate(p) {
            var A = function() {};
            A.prototype = p;
            var ret = new A();
            A.prototype = null;
            return ret;
        }

        module.exports = {
            debounce: debounce,
            extend: extend,
            formatStr: formatStr,
            inherits: inherits,
            clone: cloneObj,
            isArray: isArray,
            bind: bind,
            objectCreate: objectCreate,
            throttle: throttle
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/node.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var characterMap;

        var cnt = 0;

        function PDFNode(node, pseudo, parent, content, styles) {
            this.originalNode = node;
            this.tagName = node.tagName && node.tagName.toLowerCase();
            this.pseudo = pseudo && pseudo.toLowerCase();
            this.parentElement = parent;
            this.content = content;
            this.styles = styles;

            cnt++;

            var href = (this.tagName === "a" && this.originalNode.getAttribute("href")) || parent.href;
            // var href = parent.href || (parent.tagName === 'a' && parent.originalNode.getAttribute("href"));
            if (href) {
                this.href = href;
            }
        }

        PDFNode.getCount = function() {
            return cnt;
        };

        PDFNode.prototype.setChildren = function(children) {
            this.children = children;
        };

        PDFNode.prototype.toString = function(spacer) {
            if (!spacer) {
                spacer = "";
            }

            var str = spacer + "[" + this.constructor.name;
            if (this.tagName) {
                str += " <" + this.tagName + ">";
            }
            if (this.pseudo) {
                str += "::" + this.pseudo;
            }
            if (this.computedStyles) {
                str += " " + JSON.stringify(this.computedStyles);
            } else if (this.styles) {
                str += " " + JSON.stringify(this.styles);
            }
            if (this.content) {
                var strContent = this.content; //.replace(/\s+/, " ").replace(/^\s+|\s+$/gi, "");
                if (strContent.length > 40) {
                    strContent = strContent.slice(0, 40) + "...";
                }
                str += '"' + strContent + '"';
            }
            if (Array.isArray(this.children) && this.children.length) {
                str +=
                    "\n" +
                    this.children
                    .map(function(child) {
                        return child.toString(spacer + "  ");
                    })
                    .join(",\n") +
                    "\n" +
                    spacer;
            }
            str += "]";

            return str;
        };

        PDFNode.prototype.getA11yProperties = function() {
            if (this.parentElement.tagName === "abbr") {
                return {
                    role: "span",
                    expanded: this.parentElement.originalNode.getAttribute("title")
                };
            }
        };

        PDFNode.prototype.generate = function() {
            var replacedText = this.content;
            if (Array.isArray(characterMap)) {
                for (var i = 0; i < characterMap.length; i++) {
                    if (typeof characterMap[i].pattern === "string") {
                        replacedText = replacedText.split(characterMap[i].pattern).join(characterMap[i].replacement);
                    } else {
                        replacedText = replacedText.replace(characterMap[i].pattern, characterMap[i].replacement);
                    }
                }
            }

            var ret = {
                size: this.computedStyles.size,
                lineHeight: this.computedStyles.lineHeight,
                font: this.computedStyles.font,
                italic: this.computedStyles.italic,
                bold: this.computedStyles.bold,
                color: this.computedStyles.color,
                align: this.computedStyles.align,
                letterSpacing: this.computedStyles.letterSpacing,
                transform: this.computedStyles.transform,
                underline: this.computedStyles.underline,
                text: replacedText,
                href: this.href || undefined,
                _originalNode: this.originalNode
            };

            var a11yProperties = this.getA11yProperties();
            if (typeof a11yProperties === "object") {
                rmUtil.extend(ret, a11yProperties);
            }

            return ret;
        };

        PDFNode.setCharacterMap = function(map) {
            characterMap = map;
        };

        module.exports = PDFNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/list-marker.js", ['require', 'exports', 'module'], function(require, exports, module) {
        function alpha(n, uppercase) {
            var mod = n % 26;
            var rem = n - mod;

            var prefix = "";
            if (rem > 0) {
                prefix = alpha(rem / 26, uppercase);
            }

            return prefix + String.fromCharCode((uppercase ? 65 : 97) + mod);
        }

        var romanDigits = [
            ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"],
            ["x", "xx", "xxx", "xl", "l", "lx", "lxx", "lxxx", "xc"],
            ["c", "cc", "ccc", "cd", "d", "dc", "dcc", "dccc", "cm"],
            ["m", "mm", "mmm", "mmmm", "mmmm", "mmmmm", "mmmmmm", "mmmmmmm", "mmmmmmmm", "mmmmmmmmm"]
        ];

        function roman(n, uppercase) {
            if (isNaN(n) || n < 1 || n > 9999 || Math.floor(n) !== n) {
                throw new TypeError("Roman numeral out of valid range.");
            }
            n = String(n)
                .split("")
                .reverse();
            for (var i = 0; i < n.length; i++) {
                n[i] = romanDigits[i][n[i] - 1];
            }
            var ret = n.reverse().join("");
            if (uppercase) {
                ret = ret.toUpperCase();
            }
            return ret;
        }

        module.exports = {
            none: "",
            disc: "\u2022",
            circle: "\u006f",
            square: "\u225A0",
            decimal: function(i) {
                return i + 1 + ".";
            },
            "lower-roman": function(i) {
                return roman(i + 1) + ".";
            },
            "upper-roman": function(i) {
                return roman(i + 1, true) + ".";
            },
            "lower-alpha": function(i) {
                return alpha(i) + ".";
            },
            "lower-latin": function(i) {
                return alpha(i) + ".";
            },
            "upper-alpha": function(i) {
                return alpha(i, true) + ".";
            },
            "upper-latin": function(i) {
                return alpha(i, true) + ".";
            }
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/user-agent-styles.js", ['require', 'exports', 'module'], function(require, exports, module) {
        module.exports = [{
                selector: "html",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "address",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "body",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "dd",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "div",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "dl",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "dt",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "fieldset",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "form",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "frame",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "frameset",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h1",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h2",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h3",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h4",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h5",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "h6",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "noframes",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "ol",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "p",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "ul",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "center",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "dir",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "hr",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "menu",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "pre",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "blockquote",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "li",
                declarations: {
                    display: "list-item"
                }
            },
            {
                selector: "head",
                declarations: {
                    display: "none"
                }
            },
            {
                selector: "table",
                declarations: {
                    display: "table"
                }
            },
            {
                selector: "tr",
                declarations: {
                    display: "table-row"
                }
            },
            {
                selector: "thead",
                declarations: {
                    display: "table-header-group"
                }
            },
            {
                selector: "tbody",
                declarations: {
                    display: "table-row-group"
                }
            },
            {
                selector: "tfoot",
                declarations: {
                    display: "table-footer-group"
                }
            },
            {
                selector: "col",
                declarations: {
                    display: "table-column"
                }
            },
            {
                selector: "colgroup",
                declarations: {
                    display: "table-column-group"
                }
            },
            {
                selector: "th",
                declarations: {
                    display: "table-cell"
                }
            },
            {
                selector: "td",
                declarations: {
                    display: "table-cell"
                }
            },
            {
                selector: "caption",
                declarations: {
                    display: "table-caption"
                }
            },
            {
                selector: "th",
                declarations: {
                    "font-weight": "bolder",
                    "text-align": "center"
                }
            },
            {
                selector: "caption",
                declarations: {
                    "text-align": "center"
                }
            },
            {
                selector: "body",
                declarations: {
                    margin: "8px"
                }
            },
            {
                selector: "h1",
                declarations: {
                    "font-size": "2em",
                    margin: ".67em 0"
                }
            },
            {
                selector: "h2",
                declarations: {
                    "font-size": "1.5em",
                    margin: ".75em 0"
                }
            },
            {
                selector: "h3",
                declarations: {
                    "font-size": "1.17em",
                    margin: ".83em 0"
                }
            },
            {
                selector: "p",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "blockquote",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "ul",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "fieldset",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "form",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "ol",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "dl",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "dir",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "menu",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "h4",
                declarations: {
                    margin: "1.12em 0"
                }
            },
            {
                selector: "h5",
                declarations: {
                    "font-size": ".83em",
                    margin: "1.5em 0"
                }
            },
            {
                selector: "h6",
                declarations: {
                    "font-size": ".75em",
                    margin: "1.67em 0"
                }
            },
            {
                selector: "h2",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "strong",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "h4",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "h5",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "h6",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "b",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "h1",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "h3",
                declarations: {
                    "font-weight": "bolder"
                }
            },
            {
                selector: "blockquote",
                declarations: {
                    "margin-left": "40px",
                    "margin-right": "40px"
                }
            },
            {
                selector: "i",
                declarations: {
                    "font-style": "italic"
                }
            },
            {
                selector: "cite",
                declarations: {
                    "font-style": "italic"
                }
            },
            {
                selector: "em",
                declarations: {
                    "font-style": "italic"
                }
            },
            {
                selector: "var",
                declarations: {
                    "font-style": "italic"
                }
            },
            {
                selector: "address",
                declarations: {
                    "font-style": "italic"
                }
            },
            {
                selector: "pre",
                declarations: {
                    "font-family": "monospace"
                }
            },
            {
                selector: "tt",
                declarations: {
                    "font-family": "monospace"
                }
            },
            {
                selector: "code",
                declarations: {
                    "font-family": "monospace"
                }
            },
            {
                selector: "kbd",
                declarations: {
                    "font-family": "monospace"
                }
            },
            {
                selector: "samp",
                declarations: {
                    "font-family": "monospace"
                }
            },
            {
                selector: "pre",
                declarations: {
                    "white-space": "pre"
                }
            },
            {
                selector: "button",
                declarations: {
                    display: "inline-block"
                }
            },
            {
                selector: "select",
                declarations: {
                    display: "inline-block"
                }
            },
            {
                selector: "textarea",
                declarations: {
                    display: "inline-block"
                }
            },
            {
                selector: "input",
                declarations: {
                    display: "inline-block"
                }
            },
            {
                selector: "big",
                declarations: {
                    "font-size": "1.17em"
                }
            },
            {
                selector: "sub",
                declarations: {
                    "font-size": ".83em"
                }
            },
            {
                selector: "small",
                declarations: {
                    "font-size": ".83em"
                }
            },
            {
                selector: "sup",
                declarations: {
                    "font-size": ".83em"
                }
            },
            {
                selector: "sub",
                declarations: {
                    "vertical-align": "sub"
                }
            },
            {
                selector: "sup",
                declarations: {
                    "vertical-align": "super"
                }
            },
            {
                selector: "table",
                declarations: {
                    "border-spacing": "2px"
                }
            },
            {
                selector: "thead",
                declarations: {
                    "vertical-align": "middle"
                }
            },
            {
                selector: "tbody",
                declarations: {
                    "vertical-align": "middle"
                }
            },
            {
                selector: "tfoot",
                declarations: {
                    "vertical-align": "middle"
                }
            },
            {
                selector: "tr",
                declarations: {
                    "vertical-align": "inherit"
                }
            },
            {
                selector: "td",
                declarations: {
                    "vertical-align": "inherit"
                }
            },
            {
                selector: "th",
                declarations: {
                    "vertical-align": "inherit"
                }
            },
            {
                selector: "del",
                declarations: {
                    "text-decoration": "line-through"
                }
            },
            {
                selector: "strike",
                declarations: {
                    "text-decoration": "line-through"
                }
            },
            {
                selector: "s",
                declarations: {
                    "text-decoration": "line-through"
                }
            },
            {
                selector: "hr",
                declarations: {
                    border: "1px inset"
                }
            },
            {
                selector: "ul",
                declarations: {
                    "margin-left": "40px"
                }
            },
            {
                selector: "dir",
                declarations: {
                    "margin-left": "40px"
                }
            },
            {
                selector: "dd",
                declarations: {
                    "margin-left": "40px"
                }
            },
            {
                selector: "ol",
                declarations: {
                    "margin-left": "40px"
                }
            },
            {
                selector: "menu",
                declarations: {
                    "margin-left": "40px"
                }
            },
            {
                selector: "ul",
                declarations: {
                    "margin-top": "1em",
                    "margin-bottom": "1em"
                }
            },
            {
                selector: "ol",
                declarations: {
                    "margin-top": "1em",
                    "margin-bottom": "1em"
                }
            },
            {
                selector: "ol",
                declarations: {
                    "list-style-type": "decimal"
                }
            },
            {
                selector: "ins",
                declarations: {
                    "text-decoration": "underline"
                }
            },
            {
                selector: "u",
                declarations: {
                    "text-decoration": "underline"
                }
            },
            {
                selector: "center",
                declarations: {
                    "text-align": "center"
                }
            },
            {
                selector: "h1",
                declarations: {
                    "page-break-before": "always"
                }
            },
            {
                selector: "h2",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "h1",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "h3",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "h4",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "h5",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "h6",
                declarations: {
                    "page-break-after": "avoid"
                }
            },
            {
                selector: "ul",
                declarations: {
                    "page-break-before": "avoid"
                }
            },
            {
                selector: "ol",
                declarations: {
                    "page-break-before": "avoid"
                }
            },
            {
                selector: "dl",
                declarations: {
                    "page-break-before": "avoid"
                }
            },
            {
                selector: "figure",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "nav",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "main",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "hgroup",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "footer",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "section",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "header",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "article",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "aside",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "dialog",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "figcaption",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "mark",
                declarations: {
                    background: "#FF0",
                    color: "#000"
                }
            },
            {
                selector: "template",
                declarations: {
                    display: "none"
                }
            },
            {
                selector: "pdf-columns",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "pdf-page-content",
                declarations: {
                    display: "block"
                }
            },
            {
                selector: "ul ul",
                declarations: {
                    "margin-top": "0",
                    "margin-bottom": "0"
                }
            },
            {
                selector: "ul ol",
                declarations: {
                    "margin-top": "0",
                    "margin-bottom": "0"
                }
            },
            {
                selector: "ol ul",
                declarations: {
                    "margin-top": "0",
                    "margin-bottom": "0"
                }
            },
            {
                selector: "ol ol",
                declarations: {
                    "margin-top": "0",
                    "margin-bottom": "0"
                }
            },
            {
                selector: "br:before",
                declarations: {
                    content: '"\\A"',
                    "white-space": "pre-line"
                }
            },
            {
                selector: ":visited",
                declarations: {
                    "text-decoration": "underline"
                }
            },
            {
                selector: ":link",
                declarations: {
                    "text-decoration": "underline"
                }
            },
            {
                selector: ":focus",
                declarations: {
                    outline: "thin dotted invert"
                }
            }
        ];

    });
    defineAmd("@rmlibrary/html-pdf/src/style-manager.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var userAgentStyles = require("./user-agent-styles");
        var supportedListStyles = require("./list-marker");
        var util = require("./util");

        var defaultLineHeight = 1.16;
        var pxToPtRatio = getPxToPtRatio();

        var roleMap = {
            ul: "list",
            ol: "list",
            p: "p",
            h: "h",
            h1: "h1",
            h2: "h2",
            h3: "h3",
            h4: "h4",
            h5: "h5",
            h6: "h6",
            h7: "h7",
            td: "table-cell",
            th: "table-heading",
        };

        /*eslint-disable no-undef */
        function getPxToPtRatio() {
            return 0.75;
        }
        /*eslint-enable no-undef */

        function pxToPt(px) {
            if (!px) {
                return 0;
            }
            if (typeof px === "string") {
                px = parseFloat(px);
                if (isNaN(px)) {
                    return 0;
                }
            }
            if (typeof px === "number") {
                return px * pxToPtRatio;
            }
            return 0;
        }

        function ptToPx(pt) {
            if (!pt) {
                return 0;
            }
            if (typeof pt === "string") {
                pt = parseFloat(pt);
                if (isNaN(pt)) {
                    return 0;
                }
            }
            if (typeof pt === "number") {
                return pt / pxToPtRatio;
            }
            return 0;
        }

        function getStyleAttrStyles(e) {
            var props = e.style.cssText.split(";");
            props = props
                .filter(function(p) {
                    return p.indexOf(":") >= 0;
                })
                .map(function(p) {
                    return p
                        .split(":")
                        .map(function(str) {
                            return str.trim();
                        })
                        .slice(0, 2);
                });

            return props.reduce(function(obj, p) {
                obj[p[0]] = p[1];
                return obj;
            }, {});
        }

        function parseDirShorthand(str) {
            if (!str) {
                return {};
            }

            var parts = str.trim().split(/\s+/g);

            if (parts.length < 2) {
                parts[1] = parts[0];
            }
            if (parts.length < 3) {
                parts[2] = parts[0];
            }
            if (parts.length < 4) {
                parts[3] = parts[1];
            }

            return {
                top: parts[0],
                right: parts[1],
                bottom: parts[2],
                left: parts[3],
            };
        }

        function parseBorderShorthand(str) {
            if (!str) {
                return {};
            }

            var parts = str.trim().split(/\s+/g);

            return {
                width: parts[0],
                style: parts[1],
                color: parts[2],
            };
        }

        var colorReg = {
            rgb: /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i,
            rgba: /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+(\.\d+)?)\s*\)/i,
            hex: /#([0-9a-f]{1,2})([0-9a-f]{1,2})([0-9a-f]{1,2})$/i,
        };

        function parseCssColor(c) {
            var match;

            if (Array.isArray(c)) {
                return c;
            } // Already parsed
            if (c === "transparent") {
                return "none";
            }
            if (colorReg.hex.test(c)) {
                match = c.match(colorReg.hex);
                return [parseInt(match[1], 16), parseInt(match[2], 16), parseInt(match[3], 16), 1];
            }
            if (colorReg.rgb.test(c)) {
                match = c.match(colorReg.rgb);
                return [Number(match[1]), Number(match[2]), Number(match[3]), 1];
            }
            if (colorReg.rgba.test(c)) {
                match = c.match(colorReg.rgba);
                return [Number(match[1]), Number(match[2]), Number(match[3]), match[4]];
            }

            return c;
        }

        var lenReg = {
            pt: /([-+]?[0-9]*\.?[0-9]+)pt/,
            px: /([-+]?[0-9]*\.?[0-9]+)px/,
            em: /([-+]?[0-9]*\.?[0-9]+)em/,
            rem: /([-+]?[0-9]*\.?[0-9]+)rem/,
            pct: /([-+]?[0-9]*\.?[0-9]+)%/,
        };

        function getLength(l, emSize) {
            var match;
            if (typeof l === "number") {
                return l;
            } // Already a number
            if (l === "auto") {
                return l;
            }
            if (l === "0") {
                return 0;
            }
            if (lenReg.rem.test(l)) {
                match = l.match(lenReg.rem);
                return Number(match[1]) * 12;
            }
            if (lenReg.em.test(l)) {
                match = l.match(lenReg.em);
                return Number(match[1]) * emSize;
            }
            if (lenReg.pt.test(l)) {
                match = l.match(lenReg.pt);
                return Number(match[1]);
            }
            if (lenReg.px.test(l)) {
                match = l.match(lenReg.px);
                return pxToPt(Number(match[1]));
            }
        }

        function getLengthOrPercentage(l, emSize) {
            var length = getLength(l, emSize);
            if (typeof length !== "undefined") {
                return length;
            }
            if (lenReg.pct.test(l)) {
                var match = l.match(lenReg.pct);
                return {
                    pct: Number(match[1]) / 100
                };
            }
        }

        function parseLineHeight(str) {
            if (str === "normal" || !str) {
                return defaultLineHeight;
            }

            var ret = Number(str);
            var match;

            if (!isNaN(ret)) {
                return ret;
            }
            if (lenReg.pct.test(str)) {
                match = str.match(lenReg.pct);
                return pxToPt(Number(match[1]) / 100);
            }
            return getLength(str, 1);
        }

        function parseFontSize(str, parentSize) {
            if (str === "inherit" || !str) {
                return parentSize;
            }

            var match;
            if (lenReg.pct.test(str)) {
                match = str.match(lenReg.pct);
                return Math.round((Number(match[1]) * parentSize) / 100);
            }
            return getLength(str, parentSize);
        }

        var vAlignValues = ["baseline", "sub", "super", "text-top", "text-bottom", "middle", "top", "bottom"];

        function parseVerticalAlign(str, emSize) {
            if (vAlignValues.indexOf(str) !== -1) {
                return str;
            }

            var match;
            if (lenReg.pct.test(str)) {
                match = str.match(lenReg.pct);
                return pxToPt(Number(match[1]) / 100);
            }
            return getLength(str, emSize);
        }

        function isListStyleType(str) {
            return typeof supportedListStyles[str] !== "undefined";
        }

        function parseListStyleShorthand(str) {
            if (typeof str !== "string") {
                return {};
            }
            var split = str.replace(/^\s+|\s+$/gi, "").split(/\s+/);
            var ret = {};
            split.forEach(function(part) {
                if (isListStyleType(part)) {
                    ret.type = part;
                } else if (part === "inside" || part === "outside") {
                    ret.postition = part;
                }
            });
            return ret;
        }

        function StyleManager(rules) {
            this.rules = userAgentStyles.concat(rules);
            this.rules.forEach(function(rule) {
                StyleManager.resolveShorthands(rule.declarations);
            });
            // console.log("RULES", this.rules.length);
        }

        StyleManager.ptToPx = ptToPx;
        StyleManager.pxToPt = pxToPt;

        var unitPatterns = {
            pt: /([-+]?[0-9]*\.?[0-9]+)pt/,
            px: /([-+]?[0-9]*\.?[0-9]+)px/,
            pct: /([-+]?[0-9]*\.?[0-9]+)%/,
            fr: /([-+]?[0-9]*\.?[0-9]+)fr/,
        };
        var units = ["pt", "px", "pct", "fr"];
        StyleManager.getColumnWidths = function(columnsAttr) {
            var columnWidths = Array.isArray(columnsAttr) ? columnsAttr : columnsAttr.split(" ");
            columnWidths = columnWidths.map(function(str) {
                if (str.toLowerCase() === "auto") {
                    return {
                        value: 1,
                        unit: "fr"
                    };
                }

                var unit, match;
                for (var i = 0; i < units.length; i++) {
                    unit = units[i];
                    if (unitPatterns[unit].test(str)) {
                        match = str.match(unitPatterns[unit]);
                        return {
                            value: Number(match[1]),
                            unit: unit,
                        };
                    }
                }

                throw new TypeError("'" + str + "' is not a value column width unit.");
            });
            return columnWidths;
        };

        function extendStyles(styles, newStyles) {
            Object.keys(newStyles).forEach(function(key) {
                if (typeof newStyles[key] !== "undefined") {
                    styles[key] = newStyles[key];
                }
            });
        }

        StyleManager.prototype.resolveRules = function(rootNode) {
            this.resolved = true;
            this.rules.forEach(function(rule) {
                var matches = Array.from(rootNode.querySelectorAll(rule.selector === "" ? "*" : rule.selector));
                matches.forEach(function(el) {
                    return (el.__pdf_css_matches = (el.__pdf_css_matches || []).concat(rule));
                });
            });
        };

        StyleManager.prototype.getDeclarations = function(element) {
            var rules;
            if (this.resolved) {
                rules = element.__pdf_css_matches || [];
            } else {
                rules = this.rules.filter(function(rule) {
                    return element.matches(rule.selector);
                });
            }
            return rules
                .concat([{
                    selector: "",
                    declarations: StyleManager.resolveShorthands(getStyleAttrStyles(element)),
                }])
                .reduce(function(styles, rule) {
                    if (rule.pseudo) {
                        var pseudoKey = ":" + rule.pseudo;
                        if (!styles[pseudoKey]) {
                            styles[pseudoKey] = {};
                        }
                        extendStyles(styles[pseudoKey], rule.declarations);
                    } else {
                        extendStyles(styles, rule.declarations);
                    }
                    return styles;
                }, {});
        };

        var inheritedStyles = [
            "font-style",
            "font-weight",
            "font-size",
            "font-family",
            "line-height",
            "color",
            "text-align",
            "list-style-type",
            "list-style-position",
            "text-transform",
            "text-decoration",
            "letter-spacing"
        ];

        StyleManager.resolveShorthands = StyleManager.prototype.resolveShorthands = function(styles) {
            // Shorthand
            var border = parseBorderShorthand(styles.border);
            var borderTop = parseBorderShorthand(styles["border-top"]);
            var borderRight = parseBorderShorthand(styles["border-right"]);
            var borderBottom = parseBorderShorthand(styles["border-bottom"]);
            var borderLeft = parseBorderShorthand(styles["border-left"]);
            var borderWidth = parseDirShorthand(styles["border-width"]);
            var borderColor = parseDirShorthand(styles["border-color"]);

            styles["border-top-width"] = styles["border-top-width"] || borderTop.width || borderWidth.top || border.width;
            styles["border-left-width"] = styles["border-left-width"] || borderLeft.width || borderWidth.left || border.width;
            styles["border-right-width"] =
                styles["border-right-width"] || borderRight.width || borderWidth.right || border.width;
            styles["border-bottom-width"] =
                styles["border-bottom-width"] || borderBottom.width || borderWidth.bottom || border.width;
            styles["border-top-color"] = styles["border-top-color"] || borderTop.color || borderColor.top || border.color;
            styles["border-left-color"] = styles["border-left-color"] || borderLeft.color || borderColor.left || border.color;
            styles["border-right-color"] =
                styles["border-right-color"] || borderRight.color || borderColor.right || border.color;
            styles["border-bottom-color"] =
                styles["border-bottom-color"] || borderBottom.color || borderColor.bottom || border.color;

            var padding = parseDirShorthand(styles.padding);
            var margin = parseDirShorthand(styles.margin);

            styles["padding-left"] = styles["padding-left"] || padding.left;
            styles["padding-right"] = styles["padding-right"] || padding.right;
            styles["padding-top"] = styles["padding-top"] || padding.top;
            styles["padding-bottom"] = styles["padding-bottom"] || padding.bottom;
            styles["margin-left"] = styles["margin-left"] || margin.left;
            styles["margin-right"] = styles["margin-right"] || margin.right;
            styles["margin-top"] = styles["margin-top"] || margin.top;
            styles["margin-bottom"] = styles["margin-bottom"] || margin.bottom;

            styles["background-color"] = styles["background-color"] || styles.background;

            var listStyle = parseListStyleShorthand(styles["list-style"]);

            styles["list-style-position"] = styles["list-style-position"] || listStyle.position;
            styles["list-style-type"] = styles["list-style-type"] || listStyle.type;

            return styles;
        };

        StyleManager.resolveStyles = StyleManager.prototype.resolveStyles = function(node) {
            var styles = (node.styles = node.styles || {});

            // Defaults
            if (!styles.display) {
                styles.display = "inline";
            }

            node.styles["list-style-position"] =
                node.styles["list-style-position"] || node.parentElement["list-style-position"];
            node.styles["list-style-type"] = node.styles["list-style-type"] || node.parentElement["list-style-type"];
        };

        function allCollapsed(children) {
            var childStyles;
            for (var i = 0; i < children.length; i++) {
                childStyles = children[i].computedStyles;
                if (!isBlockLike(children[i])) {
                    return false;
                }
                if (!childStyles.collapseTopBottomMargins) {
                    return false;
                }
            }
            return true;
        }

        function marginCollapse(a, b) {
            if (!a) {
                return b;
            }
            if (!b) {
                return a;
            }
            if (a > 0 && b > 0) {
                return Math.max(a, b);
            }
            if (a < 0 && b < 0) {
                return Math.min(a, b);
            }
            return a + b;
        }

        function isBlockLike(node) {
            return node.styles.display === "block" || node.styles.display === "list-item";
        }

        function isFirstChild(parent, node) {
            return Array.isArray(parent.children) && parent.children.length > 0 && parent.children[0] === node;
        }

        function isLastChild(parent, node) {
            return (
                Array.isArray(parent.children) &&
                parent.children.length > 0 &&
                parent.children[parent.children.length - 1] === node
            );
        }

        function collapseMargins(node, parent) {
            var lastMargin = 0;
            if (Array.isArray(node.children)) {
                node.children.forEach(function(child) {
                    collapseMargins(child, node);
                    if (lastMargin && isBlockLike(child) && child.computedStyles.marginTop) {
                        child.computedStyles.marginTop = Math.max(0, child.computedStyles.marginTop - lastMargin);
                    }
                    lastMargin = child.computedStyles.marginBottom || 0;
                    if (child.computedStyles.collapseTopBottomMargins) {
                        child.computedStyles.marginBottom = 0;
                    }
                });
            }

            var styles = node.computedStyles;

            if (!Array.isArray(node.children) || node.children.length === 0 || allCollapsed(node.children)) {
                if (
                    !styles.borderTopWidth &&
                    !styles.borderBottomWidth &&
                    !styles.paddingTop &&
                    !styles.paddingBottom &&
                    !styles.height
                ) {
                    if (styles.marginTop && styles.marginBottom) {
                        styles.marginBottom = styles.marginTop = marginCollapse(styles.marginTop, styles.marginBottom);
                        styles.collapseTopBottomMargins = true;
                    }
                }
            }

            if (!parent || styles.position === "absolute" || !isBlockLike(node) || parent.tagName === "pdf-columns") {
                return;
            }

            var parentStyles = parent.computedStyles;

            if (isFirstChild(parent, node) && !parentStyles.borderTopWidth && !parentStyles.paddingTop) {
                parentStyles.marginTop = marginCollapse(parentStyles.marginTop, styles.marginTop);
                styles.marginTop = 0;
            }
            if (isLastChild(parent, node) && !parentStyles.borderBottomWidth && !parentStyles.paddingBottom) {
                parentStyles.marginBottom = marginCollapse(parentStyles.marginBottom, styles.marginBottom);
                styles.marginBottom = 0;
            }
        }

        StyleManager.prototype.collapseMargins = function(node) {
            collapseMargins(node);
        };

        StyleManager.computeStyles = StyleManager.prototype.computeStyles = function(node) {
            var ret = {};

            // Get inherited styles
            var parentStyles = {
                size: 16,
            };
            if (node.parentElement) {
                parentStyles = node.parentElement.computedStyles;
            }
            inheritedStyles.forEach(function(prop) {
                if (!node.styles[prop]) {
                    node.styles[prop] = parentStyles[prop];
                }
            });

            var fontSize = parseFontSize(node.styles["font-size"], parentStyles.size) || 16;
            var backgroundColor = parseCssColor(node.styles["background-color"]);

            // Block
            ret.borderTopWidth = getLength(node.styles["border-top-width"], fontSize);
            ret.borderLeftWidth = getLength(node.styles["border-left-width"], fontSize);
            ret.borderRightWidth = getLength(node.styles["border-right-width"], fontSize);
            ret.borderBottomWidth = getLength(node.styles["border-bottom-width"], fontSize);
            ret.borderTopColor = parseCssColor(node.styles["border-top-color"]);
            ret.borderLeftColor = parseCssColor(node.styles["border-left-color"]);
            ret.borderRightColor = parseCssColor(node.styles["border-right-color"]);
            ret.borderBottomColor = parseCssColor(node.styles["border-bottom-color"]);
            ret.borderBottomColor = Array.isArray(ret.borderBottomColor) ?
                ret.borderBottomColor.slice(0, 3) :
                ret.borderBottomColor;
            ret.borderLeftColor = Array.isArray(ret.borderLeftColor) ? ret.borderLeftColor.slice(0, 3) : ret.borderLeftColor;
            ret.borderRightColor = Array.isArray(ret.borderRightColor) ?
                ret.borderRightColor.slice(0, 3) :
                ret.borderRightColor;
            ret.borderBottomColor = Array.isArray(ret.borderBottomColor) ?
                ret.borderBottomColor.slice(0, 3) :
                ret.borderBottomColor;

            ret.background = Array.isArray(backgroundColor) ? backgroundColor.slice(0, 3) : backgroundColor;
            ret.backgroundOpacity = Array.isArray(backgroundColor) ? backgroundColor[3] || 1 : 1;
            ret.paddingLeft = getLength(node.styles["padding-left"], fontSize);
            ret.paddingRight = getLength(node.styles["padding-right"], fontSize);
            ret.paddingTop = getLength(node.styles["padding-top"], fontSize);
            ret.paddingBottom = getLength(node.styles["padding-bottom"], fontSize);
            ret.marginLeft = getLength(node.styles["margin-left"], fontSize);
            ret.marginRight = getLength(node.styles["margin-right"], fontSize);
            ret.marginTop = getLength(node.styles["margin-top"], fontSize);
            ret.marginBottom = getLength(node.styles["margin-bottom"], fontSize);
            // ret.width = getLength(node.styles.width, fontSize);
            // ret.height = getLength(node.styles.height, fontSize);
            ret.width = getLengthOrPercentage(node.styles.width, fontSize);
            ret.height = getLengthOrPercentage(node.styles.height, fontSize);

            // Absolute
            ret.position = node.styles.position;
            ret.top = getLengthOrPercentage(node.styles.top, fontSize);
            ret.left = getLengthOrPercentage(node.styles.left, fontSize);
            ret.right = getLengthOrPercentage(node.styles.right, fontSize);
            ret.bottom = getLengthOrPercentage(node.styles.bottom, fontSize);

            // Inline-block / Inline
            ret.verticalAlign = parseVerticalAlign(node.styles["vertical-align"], fontSize);

            var fontStyle = node.styles["font-style"];
            var fontWeight = node.styles["font-weight"];

            ret["font-style"] = node.styles["font-style"];
            ret["font-weight"] = node.styles["font-weight"];

            // Font styles
            ret.size = ret["font-size"] = fontSize;
            ret.lineHeight = ret["line-height"] = parseLineHeight(node.styles["line-height"], fontSize);
            ret.font = ret["font-family"] = node.styles["font-family"]; //'helvetica';
            ret.italic = fontStyle && (fontStyle.toLowerCase() === "italic" || fontStyle.toLowerCase() === "oblique");
            ret.bold =
                fontWeight &&
                (fontWeight.toLowerCase() === "bold" || fontWeight.toLowerCase() === "bolder" || Number(fontWeight) >= 600);
            ret.color = parseCssColor(node.styles.color);
            ret.color = Array.isArray(ret.color) ? ret.color.slice(0, 3) : ret.color;
            ret.align = ret["text-align"] = node.styles["text-align"];
            ret.letterSpacing = ret["letter-spacing"] = getLength(node.styles["letter-spacing"], fontSize);
            ret.transform = ret["text-transform"] = node.styles["text-transform"];
            ret["text-decoration"] = node.styles["text-decoration"];
            ret.underline = ret["text-decoration"] === "underline";

            ret.columnCount = node.styles["column-count"] ? Number(node.styles["column-count"]) : 1;
            ret.columnGap = getLength(node.styles["column-gap"], fontSize);

            ret.overflowHidden = node.styles.overflow === "hidden";

            node.computedStyles = ret;

            ret["list-style-type"] = node.styles["list-style-type"];
            ret["list-style-position"] = node.styles["list-style-position"];

            if (node.tagName && roleMap[node.tagName]) {
                ret.role = roleMap[node.tagName];
            }
            if (node.originalNode && node.originalNode.getAttribute) {
                if (node.originalNode.getAttribute("aria-hidden") === "true") {
                    ret.role = "hidden";
                }
                if (node.originalNode.getAttribute("data-pdf-role")) {
                    ret.role = node.originalNode.getAttribute("data-pdf-role");
                }
                if (node.originalNode.getAttribute("pdf-valign-first-page")) {
                    ret.verticalAlignFirst = node.originalNode.getAttribute("pdf-valign-first-page");
                }
            }

            return ret;
        };

        module.exports = StyleManager;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/absolute.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFBlockNode = require("./block");

        function PDFAbsoluteNode() {
            PDFBlockNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFAbsoluteNode, PDFBlockNode);

        PDFAbsoluteNode.prototype._getOptions = function() {
            var options = PDFBlockNode.prototype._getOptions.call(this);

            options.top = this.computedStyles.top;
            options.right = this.computedStyles.right;
            options.bottom = this.computedStyles.bottom;
            options.left = this.computedStyles.left;

            return options;
        };

        PDFAbsoluteNode.prototype.generate = function(pdf) {
            return pdf.absolute(
                this._getOptions(),
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        module.exports = PDFAbsoluteNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/columns.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var StyleManager = require("../style-manager");
        var PDFNode = require("./node");
        var PDFBlockNode = require("./block");

        function PDFColumnsNode(tagName, pseudo, parent, content, styles, attributes) {
            PDFNode.apply(this, arguments);

            if (!attributes.columns && !styles["-rm-pdf-columns"]) {
                throw new TypeError("<pdf-columns> elements must have a columns attribute or a '-rm-pdf-columns' style.");
            }

            if (styles["-rm-pdf-columns"]) {
                this.columns = StyleManager.getColumnWidths(styles["-rm-pdf-columns"]);
            } else {
                this.columns = StyleManager.getColumnWidths(attributes.columns);
            }
        }
        rmUtil.inherits(PDFColumnsNode, PDFNode);

        PDFColumnsNode.prototype.setChildren = function(children) {
            this.children = children.filter(function(child) {
                return child instanceof PDFBlockNode;
            });
        };

        PDFColumnsNode.prototype.generate = function(pdf) {
            var columns = this.columns.map(function(obj) {
                if (obj.unit === "pt") {
                    return obj.value;
                }
                if (obj.unit === "px") {
                    return StyleManager.pxToPt(obj.value);
                }
                if (obj.unit === "pct") {
                    return obj.value / 100;
                }
                return obj;
            });

            return pdf.columns({
                    columns: columns
                },
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        module.exports = PDFColumnsNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/table.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFNode = require("./node");
        var PDFBlockNode = require("./block");
        var StyleManager = require("../style-manager");

        function PDFTableCellNode() {
            PDFBlockNode.apply(this, arguments);

            var colSpan = Number(this.originalNode.getAttribute("colspan"));
            if (!isNaN(colSpan)) {
                this.colSpan = colSpan;
            }
            var rowSpan = Number(this.originalNode.getAttribute("rowspan"));
            if (!isNaN(rowSpan)) {
                this.rowSpan = rowSpan;
            }

            if (this.originalNode.hasAttribute("data-pdf-scope")) {
                this.scope = this.originalNode.getAttribute("data-pdf-scope").toLowerCase();
            } else if (this.originalNode.hasAttribute("scope")) {
                this.scope = this.originalNode.getAttribute("scope").toLowerCase();
            }
        }
        rmUtil.inherits(PDFTableCellNode, PDFBlockNode);

        PDFTableCellNode.prototype._getOptions = function() {
            var ret = PDFBlockNode.prototype._getOptions.call(this);
            ret.verticalAlign = this.computedStyles.verticalAlign;
            if (this.colSpan) {
                ret.colSpan = this.colSpan;
            }
            if (this.rowSpan) {
                ret.rowSpan = this.rowSpan;
            }
            if (this.scope) {
                ret.scope = this.scope;
            }
            return ret;
        };

        PDFTableCellNode.prototype.generate = function(pdf) {
            return pdf.td(
                this._getOptions(),
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        function PDFTableRowNode() {
            PDFNode.apply(this, arguments);
            this.children = [];
        }
        rmUtil.inherits(PDFTableRowNode, PDFNode);

        PDFTableRowNode.prototype.setChildren = function(children) {
            this.children = [];
            var that = this;
            children.forEach(function(child) {
                if (child instanceof PDFTableCellNode) {
                    that.children.push(child);
                }
            });
        };

        PDFTableRowNode.prototype.generate = function(pdf) {
            return this.children.map(function(child) {
                return child.generate(pdf);
            });
        };

        function PDFTableRowGroupNode() {
            PDFNode.apply(this, arguments);
            this.isHeader = this.styles.display === "table-header-group";
            this.children = [];
        }
        rmUtil.inherits(PDFTableRowGroupNode, PDFNode);

        PDFTableRowGroupNode.prototype.setChildren = function(children) {
            this.children = [];
            var that = this;
            children.forEach(function(child) {
                if (child instanceof PDFTableRowNode) {
                    that.children.push(child);
                }
            });
        };

        function PDFTableNode() {
            PDFNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFTableNode, PDFNode);
        PDFTableNode.Row = PDFTableRowNode;
        PDFTableNode.RowGroup = PDFTableRowGroupNode;
        PDFTableNode.Cell = PDFTableCellNode;

        PDFTableNode.prototype.setChildren = function(children) {
            this.children = [];
            var that = this;
            children.map(function(child) {
                if (child instanceof PDFTableRowGroupNode) {
                    if (child.isHeader) {
                        that.headerRows = child.children.length;
                    }
                    child.children.forEach(function(row) {
                        that.children.push(row);
                        row.parentElement = that;
                    });
                }
                if (child instanceof PDFTableRowNode) {
                    that.children.push(child);
                }
            });
        };

        PDFTableNode.prototype.generate = function(pdf) {
            if (!this.children || this.children.length === 0) {
                return pdf.block({}, []);
            }
            var columns = StyleManager.getColumnWidths(
                this.children[0].children.map(function(cell) {
                    return cell.styles.width || "1fr";
                })
            ).map(function(column) {
                if (column.unit === "px") {
                    return {
                        value: StyleManager.pxToPt(column.value),
                        unit: "pt"
                    };
                }

                return column;
            });
            var children = this.children.map(function(child) {
                return child.generate(pdf);
            });
            // console.log(children);
            return pdf.table({
                columns: columns,
                headerRows: this.headerRows || 0,
                role: this.computedStyles.role
            }, children);
        };

        module.exports = PDFTableNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/image.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFCanvasNode = require("./canvas");

        var extMap = {
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            png: "image/png"
        };

        function PDFImageNode(node) {
            var extMatch = node.src.match(/\.(\w+)(\?.*)?(#.*)?$/);
            var ext = (extMatch ? extMatch[1] : "png").toLowerCase();

            this.dataType = extMap[ext] || extMap.jpeg;

            PDFCanvasNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFImageNode, PDFCanvasNode);

        PDFImageNode.prototype.getDataUri = function(dataType) {
            if (this.originalNode.src && this.originalNode.src.indexOf("data:") === 0) {
                return this.originalNode.src;
            }
            var document = this.originalNode.ownerDocument;

            var canvas = document.createElement("canvas");
            canvas.width = this.originalNode.naturalWidth || this.originalNode.width;
            canvas.height = this.originalNode.naturalHeight || this.originalNode.height;

            canvas.getContext("2d").drawImage(this.originalNode, 0, 0);

            var dataUri = canvas.toDataURL(dataType);
            return dataUri;
        };

        module.exports = PDFImageNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/canvas.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var StyleManager = require("../style-manager");
        var PDFNode = require("./node");
        var PDFBlockNode = require("./block");

        var numPattern = /^\d+(\.\d+)?$/;

        function PDFCanvasNode(node, pseudo, parent, content, styles, attributes) {
            PDFNode.apply(this, arguments);

            this.srcWidth = node.width;
            this.srcHeight = node.height;

            var widthAttr = attributes.width;
            var heightAttr = attributes.height;
            if (widthAttr && numPattern.test(widthAttr)) {
                widthAttr = Number(widthAttr);
            } else {
                widthAttr = undefined;
            }
            if (heightAttr && numPattern.test(heightAttr)) {
                heightAttr = Number(heightAttr);
            } else {
                heightAttr = undefined;
            }

            this.alt = attributes.alt || "";

            this.attr = {
                width: widthAttr,
                height: heightAttr,
            };

            this.generateFn = node.pdfGenerate;

            Object.defineProperty(this, "dataUri", {
                get: function() {
                    return this.getDataUri(this.dataType || "image/png");
                },
            });
        }
        rmUtil.inherits(PDFCanvasNode, PDFNode);

        PDFCanvasNode.prototype.isInlineBlock = function() {
            return true;
        };

        PDFCanvasNode.prototype.getDataUri = function(dataType) {
            return this.originalNode.toDataURL(dataType || "image/png");
        };

        PDFCanvasNode.prototype.generate = function(pdf) {
            var styles = PDFBlockNode.prototype._getOptions.call(this);
            styles.verticalAlign = this.computedStyles.verticalAlign || "baseline";
            styles.paddingLeft = 0;
            styles.paddingRight = 0;
            styles.paddingTop = 0;
            styles.paddingBottom = 0;
            if (this.attr.width && typeof styles.width === "undefined") {
                styles.width = StyleManager.pxToPt(this.attr.width);
            }
            if (this.attr.height && typeof styles.height === "undefined") {
                styles.height = StyleManager.pxToPt(this.attr.height);
            }

            var pdfImage;
            if (typeof this.generateFn !== "function") {
                pdfImage = pdf.image({
                    width: this.computedStyles.width,
                    height: this.computedStyles.height,
                    srcWidth: StyleManager.pxToPt(this.srcWidth),
                    srcHeight: StyleManager.pxToPt(this.srcHeight),
                    src: this.dataUri,
                    alt: this.alt,
                });
            } else {
                var generateFn = this.generateFn;
                pdfImage = pdf.canvas(styles.width, styles.height, this.alt, function(doc, cursor) {
                    var canvas = cursor.doc.canvas;
                    canvas.width = cursor.width / 0.75;
                    canvas.height = cursor.height / 0.75;
                    var ctx = canvas.getContext("2d");
                    ctx.autoPaging = false;
                    ctx.save();
                    ctx.autoPaging = false;
                    ctx.transform(0.75, 0, 0, 0.75, cursor.x, cursor.y);
                    ctx.beginPath();
                    ctx.rect(0, 0, cursor.width / 0.75, cursor.height / 0.75);
                    ctx.clip();
                    generateFn.call(this.originalNode, doc, cursor, canvas);
                    ctx.restore();
                });
            }

            var ret;
            if (this.styles.display === "inline" || this.styles.display === "inline-block") {
                ret = pdf.inlineBlock(styles, [pdfImage]);
            } else if (this.styles.display === "block") {
                ret = pdf.block(styles, [pdfImage]);
            }
            if (this.href) {
                ret.href = this.href;
            }
            return ret;
        };

        module.exports = PDFCanvasNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/inline-block.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFBlockNode = require("./block");

        function PDFInlineBlockNode() {
            PDFBlockNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFInlineBlockNode, PDFBlockNode);

        PDFInlineBlockNode.prototype.isInlineBlock = function() {
            return true;
        };

        PDFInlineBlockNode.prototype._getOptions = function() {
            var ret = PDFBlockNode.prototype._getOptions.call(this);
            ret.verticalAlign = this.computedStyles.verticalAlign;
            return ret;
        };

        PDFInlineBlockNode.prototype.generate = function(pdf) {
            return pdf.inlineBlock(
                this._getOptions(),
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        module.exports = PDFInlineBlockNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/section.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFPage = require("./page");
        var PDFPageTemplate = require("./page-template");

        function PDFSection(children, attributes) {
            PDFPage.apply(this, arguments);

            this.templateId = attributes.template;
        }
        rmUtil.inherits(PDFSection, PDFPage);

        PDFSection.prototype.getBlock = function(pdf) {
            var templateNode = this.templateId ? PDFPageTemplate.getById(this.templateId) : null;
            var template, pageFormat, pageOrientation;
            var skipFirst = false;

            if (templateNode) {
                pageFormat = templateNode.size || "letter";
                pageOrientation = templateNode.orientation || "portrait";
            } else {
                pageFormat = "letter";
                pageOrientation = "portrait";
            }

            this.size = pageFormat;
            this.orientation = pageOrientation;

            if (!pdf) {
                pdf = this.getPDF();
                skipFirst = true;
            }

            if (templateNode) {
                template = templateNode.generate(pdf);
            } else {
                template = pdf.block({}, []);
            }

            var contents = pdf.block({},
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
            var section = pdf.section({
                format: pageFormat,
                orientation: pageOrientation
            }, template, contents);

            section.pdf = pdf;
            section.skipFirst = skipFirst;
            return section;
        };

        PDFSection.prototype.getNumberOfPages = function() {
            var section = this.getBlock();
            return section.getNumberOfPages(section.pdf.doc);
        };

        PDFSection.prototype.generate = function(pdf) {
            var section = this.getBlock(pdf);

            section.draw(section.pdf.doc, section.skipFirst);

            return section.pdf;
        };

        module.exports = PDFSection;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/list-item.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFBlockNode = require("./block");
        var listMarkers = require("../list-marker");
        var PDFTextNode = require("./text");
        var StyleManager = require("../style-manager");
        var PDFInlineBlockNode = require("./inline-block");

        function PDFListMarkerNode(markerText, parent) {
            PDFInlineBlockNode.call(this, {}, null, parent);

            this.markerText = markerText;

            StyleManager.resolveStyles(this);
            StyleManager.computeStyles(this);
        }
        rmUtil.inherits(PDFListMarkerNode, PDFInlineBlockNode);

        PDFListMarkerNode.prototype._getOptions = function() {
            var ret = PDFInlineBlockNode.prototype._getOptions.call(this);
            ret.marginRight = this.computedStyles.size * 0.5;
            return ret;
        };

        PDFListMarkerNode.prototype.generate = function(pdf) {
            var options = this._getOptions();
            options.width = pdf.doc.getStringUnitWidth(this.markerText, {
                kerning: []
            }) * this.computedStyles.size;
            options.height = this.computedStyles.size * this.computedStyles.lineHeight;
            return pdf.inlineBlock(options, [pdf.text(PDFTextNode.prototype._getOptions.call(this), [this.markerText])]);
        };

        function PDFListItemNode() {
            PDFBlockNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFListItemNode, PDFBlockNode);

        PDFListItemNode.prototype._getOptions = function() {
            var ret = PDFBlockNode.prototype._getOptions.call(this);
            ret.size = this.computedStyles.size;
            ret.font = this.computedStyles.font;
            ret.color = this.computedStyles.color;
            return ret;
        };

        function findFirstText(children) {
            for (var i = 0; i < children.length; i++) {
                if (children[i] instanceof PDFTextNode) {
                    return children[i];
                }
                if (Array.isArray(children[i].children)) {
                    var firstText = findFirstText(children[i].children);
                    if (firstText) {
                        return firstText;
                    }
                }
            }
        }

        PDFListItemNode.prototype.generate = function(pdf) {
            var listMarker = listMarkers[this.styles["list-style-type"] || "disc"];
            var position = this.styles["list-style-position"] || "outside";

            if (typeof listMarker === "function") {
                var index = this.parentElement.children.indexOf(this);
                listMarker = listMarker(index);
            }

            if (listMarker && position === "inside") {
                var firstText = findFirstText(this.children || []);
                if (!firstText) {
                    firstText = new PDFTextNode({}, "marker", this, null, {});
                    StyleManager.resolveStyles(firstText);
                    StyleManager.computeStyles(firstText);
                    firstText.setChildren([]);
                    this.children.unshift(firstText);
                }
                var newNode = new PDFListMarkerNode(listMarker, this);
                firstText.children.unshift(newNode);
            }

            var options = this._getOptions();
            var pdfChildren = this.children.map(function(child) {
                return child.generate(pdf);
            });

            if (listMarker && position !== "inside") {
                options.markerText = listMarker;
                return pdf.listItem(options, pdfChildren);
            } else {
                return pdf.block(options, pdfChildren);
            }
        };

        module.exports = PDFListItemNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/page-template.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFPage = require("./page");
        var PDFNode = require("./node");

        var allTemplates = {};

        function PDFPageContent() {
            PDFNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFPageContent, PDFNode);

        PDFPageContent.prototype.generate = function(pdf) {
            return pdf.sectionContent({
                verticalAlign: this.computedStyles.verticalAlign,
                verticalAlignFirst: this.computedStyles.verticalAlignFirst
            });
        };

        function PDFPageTemplate(children, attributes) {
            PDFPage.apply(this, arguments);

            this.id = attributes.id;

            if (this.id) {
                allTemplates[this.id] = this;
            }
        }
        rmUtil.inherits(PDFPageTemplate, PDFPage);

        PDFPageTemplate.PageContent = PDFPageContent;
        PDFPageTemplate.getById = function(id) {
            return allTemplates[id];
        };

        PDFPageTemplate.prototype.generate = function(pdf) {
            return this.getBlock(pdf);
        };

        module.exports = PDFPageTemplate;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/svg.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFCanvasNode = require("./canvas");
        var _r = require;
        var canvg = (function() {
            try {
                // eslint-disable-next-line no-undef
                return window.canvg;
            } catch (e) {
                // Do nothing
            }
            try {
                return _r("canvg");
            } catch (e$1) {
                // Do nothing
            }
        })();

        function outerHTML(node) {
            var tmpDiv = node.ownerDocument.createElement("div");
            var clone = node.cloneNode(true);
            tmpDiv.appendChild(clone);
            var outerHTML = tmpDiv.innerHTML;
            tmpDiv.innerHTML = "";
            return outerHTML;
        }

        function PDFSVGNode(node) {
            PDFCanvasNode.apply(this, arguments);

            this.generateFn = function(doc, cursor) {
                if (!canvg) {
                    return;
                }

                var svgText = (node.outerHTML || outerHTML(node)).replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"/, "");
                var canvas = doc.canvas;
                canvas.width = cursor.width;
                canvas.height = cursor.height;
                var ctx = canvas.getContext("2d");
                if (typeof ctx.setLineDash !== "function") {
                    var ctxProto = Object.getPrototypeOf(ctx);
                    var ctxProto_restore = ctxProto.restore;
                    ctxProto.restore = function() {
                        ctxProto_restore.apply(this, arguments);
                        this.pdf.setLineDash(this.ctx.lineDash, this.ctx.lineDashOffset);
                    };
                    ctxProto.setLineDash = function(segments) {
                        this.ctx.lineDash = segments;
                        this.pdf.setLineDash(segments, this.ctx.lineDashOffset || 0);
                    };
                    Object.defineProperty(ctx, "lineDashOffset", {
                        get: function() {
                            return this.ctx.lineDashOffset;
                        },
                        set: function(value) {
                            this.ctx.lineDashOffset = value;
                            this.pdf.setLineDash(this.ctx.lineDash, value);
                        }
                    });
                }
                ctx.autoPaging = false;
                ctx.save();
                ctx.autoPaging = false;

                canvg(canvas, svgText, {
                    ignoreMouse: true,
                    ignoreAnimation: true,
                    ignoreDimensions: true
                });

                ctx.restore();
            };
        }
        rmUtil.inherits(PDFSVGNode, PDFCanvasNode);

        PDFSVGNode.prototype.getDataUri = function() {
            return "";
        };

        module.exports = PDFSVGNode;

    });
    define("@rmlibrary/tween/src/easing.js", function(require, exports, module) {
        /**
         * Contains all of the built-in easings.
         *
         * See [Easing Examples](./examples/easing.html) for demos.
         *
         */
        var Easing = {
            linear: function(t) {
                return t;
            },
            easeIn: function(t) {
                return Math.pow(t, 2);
            },
            easeOut: function(t) {
                return 1 - Math.pow(1 - t, 2);
            },
            easeInOut: function(t) {
                if (t <= 0.5) {
                    return 0.5 * Math.pow(t * 2, 2);
                } else {
                    return 1 - 0.5 * Math.pow(2 - t * 2, 2);
                }
            },
            cubicIn: function(t) {
                return Math.pow(t, 3);
            },
            cubicOut: function(t) {
                return 1 - Math.pow(1 - t, 3);
            },
            cubicInOut: function(t) {
                if (t <= 0.5) {
                    return 0.5 * Math.pow(t * 2, 3);
                } else {
                    return 1 - 0.5 * Math.pow(2 - t * 2, 3);
                }
            },
        };
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9lYXNpbmcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBY0E7Ozs7O0dBS0c7QUFDSCxNQUFNLENBQUMsSUFBTSxNQUFNLEdBQW9CO0lBQ25DLE1BQU0sRUFBRSxVQUFVLENBQUM7UUFDZixPQUFPLENBQUMsQ0FBQztJQUNiLENBQUM7SUFDRCxNQUFNLEVBQUUsVUFBVSxDQUFDO1FBQ2YsT0FBTyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUMxQixDQUFDO0lBQ0QsT0FBTyxFQUFFLFVBQVUsQ0FBQztRQUNoQixPQUFPLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDbEMsQ0FBQztJQUNELFNBQVMsRUFBRSxVQUFVLENBQUM7UUFDbEIsSUFBSSxDQUFDLElBQUksR0FBRztZQUFFLE9BQU8sR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQzs7WUFDekMsT0FBTyxDQUFDLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDakQsQ0FBQztJQUNELE9BQU8sRUFBRSxVQUFVLENBQUM7UUFDaEIsT0FBTyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUMxQixDQUFDO0lBQ0QsUUFBUSxFQUFFLFVBQVUsQ0FBQztRQUNqQixPQUFPLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDbEMsQ0FBQztJQUNELFVBQVUsRUFBRSxVQUFVLENBQUM7UUFDbkIsSUFBSSxDQUFDLElBQUksR0FBRztZQUFFLE9BQU8sR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQzs7WUFDekMsT0FBTyxDQUFDLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDakQsQ0FBQztDQUNKLENBQUMiLCJmaWxlIjoic3JjL2Vhc2luZy5qcyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCB0eXBlIEVhc2luZ0Z1bmN0aW9uID0gKHQ6IG51bWJlcikgPT4gbnVtYmVyO1xuXG5leHBvcnQgaW50ZXJmYWNlIERFRkFVTFRfRUFTSU5HUyB7XG4gICAgbGluZWFyOiBFYXNpbmdGdW5jdGlvbjtcbiAgICBlYXNlSW46IEVhc2luZ0Z1bmN0aW9uO1xuICAgIGVhc2VPdXQ6IEVhc2luZ0Z1bmN0aW9uO1xuICAgIGVhc2VJbk91dDogRWFzaW5nRnVuY3Rpb247XG4gICAgY3ViaWNJbjogRWFzaW5nRnVuY3Rpb247XG4gICAgY3ViaWNPdXQ6IEVhc2luZ0Z1bmN0aW9uO1xuICAgIGN1YmljSW5PdXQ6IEVhc2luZ0Z1bmN0aW9uO1xufVxuXG5leHBvcnQgdHlwZSBFYXNlID0ga2V5b2YgREVGQVVMVF9FQVNJTkdTIHwgRWFzaW5nRnVuY3Rpb247XG5cbi8qKlxuICogQ29udGFpbnMgYWxsIG9mIHRoZSBidWlsdC1pbiBlYXNpbmdzLlxuICpcbiAqIFNlZSBbRWFzaW5nIEV4YW1wbGVzXSguL2V4YW1wbGVzL2Vhc2luZy5odG1sKSBmb3IgZGVtb3MuXG4gKlxuICovXG5leHBvcnQgY29uc3QgRWFzaW5nOiBERUZBVUxUX0VBU0lOR1MgPSB7XG4gICAgbGluZWFyOiBmdW5jdGlvbiAodCkge1xuICAgICAgICByZXR1cm4gdDtcbiAgICB9LFxuICAgIGVhc2VJbjogZnVuY3Rpb24gKHQpIHtcbiAgICAgICAgcmV0dXJuIE1hdGgucG93KHQsIDIpO1xuICAgIH0sXG4gICAgZWFzZU91dDogZnVuY3Rpb24gKHQpIHtcbiAgICAgICAgcmV0dXJuIDEgLSBNYXRoLnBvdygxIC0gdCwgMik7XG4gICAgfSxcbiAgICBlYXNlSW5PdXQ6IGZ1bmN0aW9uICh0KSB7XG4gICAgICAgIGlmICh0IDw9IDAuNSkgcmV0dXJuIDAuNSAqIE1hdGgucG93KHQgKiAyLCAyKTtcbiAgICAgICAgZWxzZSByZXR1cm4gMSAtIDAuNSAqIE1hdGgucG93KDIgLSB0ICogMiwgMik7XG4gICAgfSxcbiAgICBjdWJpY0luOiBmdW5jdGlvbiAodCkge1xuICAgICAgICByZXR1cm4gTWF0aC5wb3codCwgMyk7XG4gICAgfSxcbiAgICBjdWJpY091dDogZnVuY3Rpb24gKHQpIHtcbiAgICAgICAgcmV0dXJuIDEgLSBNYXRoLnBvdygxIC0gdCwgMyk7XG4gICAgfSxcbiAgICBjdWJpY0luT3V0OiBmdW5jdGlvbiAodCkge1xuICAgICAgICBpZiAodCA8PSAwLjUpIHJldHVybiAwLjUgKiBNYXRoLnBvdyh0ICogMiwgMyk7XG4gICAgICAgIGVsc2UgcmV0dXJuIDEgLSAwLjUgKiBNYXRoLnBvdygyIC0gdCAqIDIsIDMpO1xuICAgIH0sXG59O1xuIl19

        Object.defineProperties(exports, {
            Easing: {
                'get': function() {
                    return Easing;
                },
                enumerable: true
            }
        });
    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/text.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var PDFNode = require("./node");

        function PDFTextNode() {
            PDFNode.apply(this, arguments);
        }
        rmUtil.inherits(PDFTextNode, PDFNode);

        PDFTextNode.prototype.setChildren = function(children) {
            clearStartWhitespace(children);
            clearEndWhitespace(children);
            clearExtraWhiteSpace(children);
            this.children = removeEmptyNodes(children);
        };

        function clearExtraWhiteSpace(children) {
            var lastEndedWhite = false;

            function _clearExtraWhiteSpace(children) {
                children.forEach(function(child) {
                    if (typeof child.content === "string") {
                        child.content = child.content.replace(/\s+/g, " ");
                        if (lastEndedWhite) {
                            child.content = child.content.replace(/^\s+/, "");
                        }
                        lastEndedWhite = /\s+$/.test(child.content);
                    } else if (!child.styles.display || child.styles.display === "inline") {
                        _clearExtraWhiteSpace(child.children);
                    } else {
                        lastEndedWhite = false;
                    }
                });
            }
            _clearExtraWhiteSpace(children);
        }

        function clearStartWhitespace(children) {
            for (var i = 0; i < children.length; i++) {
                var child = children[i];
                if (child.isInlineBlock && child.isInlineBlock()) {
                    return true;
                } else if (typeof child.content === "string") {
                    child.content = child.content.replace(/^\s+/, "");
                    if (child.content.length > 0) {
                        return true;
                    }
                } else if (Array.isArray(child.children)) {
                    if (clearStartWhitespace(child.children)) {
                        return true;
                    }
                }
            }
            return false;
        }

        function clearEndWhitespace(children) {
            for (var i = children.length - 1; i >= 0; i--) {
                var child = children[i];
                if (child.isInlineBlock && child.isInlineBlock()) {
                    return true;
                } else if (typeof child.content === "string") {
                    child.content = child.content.replace(/\s+$/, "");
                    if (child.content.length > 0) {
                        return true;
                    }
                } else if (Array.isArray(child.children)) {
                    if (clearEndWhitespace(child.children)) {
                        return true;
                    }
                }
            }
            return false;
        }

        function removeEmptyNodes(children) {
            var ret = [];
            children.forEach(function(child) {
                if (child.isInlineBlock && child.isInlineBlock()) {
                    ret.push(child);
                } else if (typeof child.content === "string" && child.content.length > 0) {
                    ret.push(child);
                } else if (Array.isArray(child.children)) {
                    child.children = removeEmptyNodes(child.children);
                    if (child.children.length > 0) {
                        ret.push(child);
                    }
                }
            });
            return ret;
        }

        // function flattenNodes(parent, children) {
        //     children.forEach(function (node) {
        //         if (!node.tagName) {
        //             node.styles = parent.styles;
        //             flattened.push(node);
        //             return flattened;
        //         }
        //         var display = base.getDisplay(node, styleManager);
        //         if (display === 'inline-block' || node.tagName.toLowerCase() === 'img') {
        //             flattened.push(node);
        //             return flattened;
        //         }
        //         if (display !== 'inline') {
        //             util.warn("Display type '" + display + "' not supported in inline element.");
        //             return flattened;
        //         } else {
        //             var childNodes = Array.prototype.slice.call(node.childNodes, 0);
        //             return flattened.concat(flattenNodes(childNodes, styleManager));
        //         }
        //     });
        // }
        //
        // PDFTextNode.prototype._flattenNodes = function (children) {
        //     var flattened = [];
        //
        //
        // };

        function hasContent(children) {
            if (!Array.isArray(children)) {
                return false;
            }
            for (var i = 0; i < children.length; i++) {
                if (!children[i].tagName && !/^\s*$/.test(children[i].content)) {
                    return true;
                }
                if (
                    children[i].styles.display !== "inline" ||
                    children[i].tagName === "img" ||
                    hasContent(children[i].children)
                ) {
                    return true;
                }
            }
            return false;
        }

        PDFTextNode.prototype.hasContent = function() {
            return hasContent(this.children);
        };

        function flattenNodes(nodes) {
            var flattened = [];

            function _flatten(node) {
                if (node.content) {
                    flattened.push(node);
                } else if (node.isInlineBlock && node.isInlineBlock()) {
                    flattened.push(node);
                } else if (Array.isArray(node.children)) {
                    node.children.forEach(function(child) {
                        _flatten(child);
                    });
                }
            }
            nodes.forEach(_flatten);
            return flattened;
        }

        PDFTextNode.prototype._getOptions = function() {
            return {
                size: this.computedStyles.size,
                lineHeight: this.computedStyles.lineHeight,
                font: this.computedStyles.font,
                italic: this.computedStyles.italic,
                bold: this.computedStyles.bold,
                color: this.computedStyles.color,
                align: this.computedStyles.align,
                letterSpacing: this.computedStyles.letterSpacing,
                transform: this.computedStyles.transform,
                underline: this.computedStyles.underline,
                text: this.content
            };
        };

        PDFTextNode.prototype.generate = function(pdf) {
            var flattenedNodes = flattenNodes(this.children);
            var pdfChildren = flattenedNodes.map(function(node) {
                var chunk = node.generate(pdf);
                return chunk;
            });
            return pdf.text(this._getOptions(), pdfChildren);
        };

        module.exports = PDFTextNode;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/block.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var rmUtil = require("../rmlibrary_old/util");
        var util = require("../util");
        var PDFTextNode = require("./text");
        var PDFNode = require("./node");

        function newBlock(display) {
            return {
                display: display,
                children: [],
            };
        }

        function PDFBlockNode() {
            PDFNode.apply(this, arguments);

            this.drawHook = this.originalNode.drawHook;
        }
        rmUtil.inherits(PDFBlockNode, PDFNode);

        PDFBlockNode.prototype.setChildren = function(children) {
            this.children = this._splitBlockInline(children);
        };

        var displayMap = {
            block: "block",
            "list-item": "block",
            table: "block",
            inline: "inline",
            "inline-block": "inline",
        };

        PDFBlockNode.prototype._splitBlockInline = function(children) {
            var groups = [];
            var that = this;
            children.forEach(function(node) {
                if (!node.tagName && !node.content) {
                    return;
                }

                var isTextNode = !node.tagName;
                var display = isTextNode ? "inline" : displayMap[node.styles.display || "inline"];

                if (!display) {
                    util.warn("Display type '" + display + "' not supported in block.");
                    return;
                }

                if (!groups.length) {
                    groups.push(newBlock(display));
                }

                var lastGroup = groups[groups.length - 1];

                if (lastGroup.display !== display) {
                    groups.push(newBlock(display));
                    lastGroup = groups[groups.length - 1];
                }

                lastGroup.children.push(node);
            });
            children = [];
            groups.forEach(function(group) {
                if (group.display === "block") {
                    children = children.concat(group.children);
                } else if (group.display === "inline") {
                    var textBlock = new PDFTextNode({}, null, that, null, {});
                    textBlock.setChildren(group.children);
                    if (textBlock.hasContent()) {
                        children.push(textBlock);
                    }
                }
            });
            return children;
        };

        PDFBlockNode.prototype._getOptions = function() {
            var ret = {
                borderTopWidth: this.computedStyles.borderTopWidth,
                borderLeftWidth: this.computedStyles.borderLeftWidth,
                borderRightWidth: this.computedStyles.borderRightWidth,
                borderBottomWidth: this.computedStyles.borderBottomWidth,
                borderTopColor: this.computedStyles.borderTopColor,
                borderLeftColor: this.computedStyles.borderLeftColor,
                borderRightColor: this.computedStyles.borderRightColor,
                borderBottomColor: this.computedStyles.borderBottomColor,
                background: this.computedStyles.background,
                backgroundOpacity: this.computedStyles.backgroundOpacity,
                paddingLeft: this.computedStyles.paddingLeft,
                paddingRight: this.computedStyles.paddingRight,
                paddingTop: this.computedStyles.paddingTop,
                paddingBottom: this.computedStyles.paddingBottom,
                marginLeft: this.computedStyles.marginLeft,
                marginRight: this.computedStyles.marginRight,
                marginTop: this.computedStyles.marginTop,
                //marginBottom: this.computedStyles.collapseTopBottomMargins ? 0 : this.computedStyles.marginBottom,
                marginBottom: this.computedStyles.marginBottom,
                width: this.computedStyles.width,
                height: this.computedStyles.height,
                avoidBreakInside: this.styles["page-break-inside"] === "avoid" || this.styles["break-inside"] === "avoid",
                avoidBreakBefore: this.styles["page-break-before"] === "avoid" || this.styles["break-before"] === "avoid",
                columnCount: this.computedStyles.columnCount,
                columnGap: this.computedStyles.columnGap,
                overflowHidden: this.computedStyles.overflowHidden,
                drawHook: this.drawHook,
            };
            if (this.computedStyles.role) {
                ret.role = this.computedStyles.role;
            }
            return ret;
        };

        PDFBlockNode.prototype.generate = function(pdf) {
            return pdf.block(
                this._getOptions(),
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        module.exports = PDFBlockNode;

    });
    define("@rmlibrary/tween/src/bezier.js", function(require, exports, module) {
        var CubicBezier = /** @class */ (function() {
            function CubicBezier(x1, y1, x2, y2) {
                this.x1 = x1;
                this.x2 = x2;
                this.y1 = y1;
                this.y2 = y2;
                this.Ax = 3.0 * x1 - 3.0 * x2 + 1;
                this.Bx = 3.0 * x2 - 6.0 * x1;
                this.Cx = 3.0 * x1;
                this.Ay = 3.0 * y1 - 3.0 * y2 + 1;
                this.By = 3.0 * y2 - 6.0 * y1;
                this.Cy = 3.0 * y1;
                this.cache = {};
            }
            CubicBezier.prototype.x = function(t) {
                return ((this.Ax * t + this.Bx) * t + this.Cx) * t;
            };
            CubicBezier.prototype.dx = function(t) {
                return (3.0 * this.Ax * t + 2 * this.Bx) * t + this.Cx;
            };
            CubicBezier.prototype.yForT = function(t) {
                return ((this.Ay * t + this.By) * t + this.Cy) * t;
            };
            CubicBezier.prototype.findT = function(x) {
                var t = x;
                for (var i = 0; i < 5; i++) {
                    var dx = this.dx(t);
                    if (dx === 0) {
                        return t;
                    }
                    var _x = this.x(t) - x;
                    t = t - _x / dx;
                }
                return t;
            };
            CubicBezier.prototype.y = function(x) {
                if (this.cache[x]) {
                    return this.cache[x];
                }
                var t = this.findT(x);
                var y = this.yForT(t);
                this.cache[x] = y;
                return y;
            };
            return CubicBezier;
        }());

        //# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUM7UUFDbEIsT0FBTyxDQUFDLENBQUM7SUFDYixDQUFDO0lBQ0wsa0JBQUM7QUFBRCxDQTVEQSxBQTREQyxJQUFBIiwiZmlsZSI6InNyYy9iZXppZXIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbnRlcmZhY2UgQ3ViaWNCZXppZXJDYWNoZSB7XG4gICAgW2tleTogbnVtYmVyXTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQ3ViaWNCZXppZXIge1xuICAgIHB1YmxpYyB4MTogbnVtYmVyO1xuICAgIHB1YmxpYyB4MjogbnVtYmVyO1xuICAgIHB1YmxpYyB5MTogbnVtYmVyO1xuICAgIHB1YmxpYyB5MjogbnVtYmVyO1xuICAgIHB1YmxpYyBBeDogbnVtYmVyO1xuICAgIHB1YmxpYyBCeDogbnVtYmVyO1xuICAgIHB1YmxpYyBDeDogbnVtYmVyO1xuICAgIHB1YmxpYyBBeTogbnVtYmVyO1xuICAgIHB1YmxpYyBCeTogbnVtYmVyO1xuICAgIHB1YmxpYyBDeTogbnVtYmVyO1xuXG4gICAgcHJpdmF0ZSBjYWNoZTogQ3ViaWNCZXppZXJDYWNoZTtcblxuICAgIHB1YmxpYyBjb25zdHJ1Y3Rvcih4MTogbnVtYmVyLCB5MTogbnVtYmVyLCB4MjogbnVtYmVyLCB5MjogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMueDEgPSB4MTtcbiAgICAgICAgdGhpcy54MiA9IHgyO1xuICAgICAgICB0aGlzLnkxID0geTE7XG4gICAgICAgIHRoaXMueTIgPSB5MjtcblxuICAgICAgICB0aGlzLkF4ID0gMy4wICogeDEgLSAzLjAgKiB4MiArIDE7XG4gICAgICAgIHRoaXMuQnggPSAzLjAgKiB4MiAtIDYuMCAqIHgxO1xuICAgICAgICB0aGlzLkN4ID0gMy4wICogeDE7XG4gICAgICAgIHRoaXMuQXkgPSAzLjAgKiB5MSAtIDMuMCAqIHkyICsgMTtcbiAgICAgICAgdGhpcy5CeSA9IDMuMCAqIHkyIC0gNi4wICogeTE7XG4gICAgICAgIHRoaXMuQ3kgPSAzLjAgKiB5MTtcblxuICAgICAgICB0aGlzLmNhY2hlID0ge307XG4gICAgfVxuXG4gICAgcHVibGljIHgodDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuICgodGhpcy5BeCAqIHQgKyB0aGlzLkJ4KSAqIHQgKyB0aGlzLkN4KSAqIHQ7XG4gICAgfVxuICAgIHB1YmxpYyBkeCh0OiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gKDMuMCAqIHRoaXMuQXggKiB0ICsgMiAqIHRoaXMuQngpICogdCArIHRoaXMuQ3g7XG4gICAgfVxuXG4gICAgcHVibGljIHlGb3JUKHQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIHJldHVybiAoKHRoaXMuQXkgKiB0ICsgdGhpcy5CeSkgKiB0ICsgdGhpcy5DeSkgKiB0O1xuICAgIH1cblxuICAgIHB1YmxpYyBmaW5kVCh4OiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICBsZXQgdCA9IHg7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBkeCA9IHRoaXMuZHgodCk7XG4gICAgICAgICAgICBpZiAoZHggPT09IDApIHJldHVybiB0O1xuICAgICAgICAgICAgY29uc3QgX3ggPSB0aGlzLngodCkgLSB4O1xuICAgICAgICAgICAgdCA9IHQgLSBfeCAvIGR4O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0O1xuICAgIH1cblxuICAgIHB1YmxpYyB5KHg6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIGlmICh0aGlzLmNhY2hlW3hdKSByZXR1cm4gdGhpcy5jYWNoZVt4XTtcblxuICAgICAgICBjb25zdCB0ID0gdGhpcy5maW5kVCh4KTtcbiAgICAgICAgY29uc3QgeSA9IHRoaXMueUZvclQodCk7XG4gICAgICAgIHRoaXMuY2FjaGVbeF0gPSB5O1xuICAgICAgICByZXR1cm4geTtcbiAgICB9XG59XG4iXX0=

        Object.defineProperties(exports, {
            CubicBezier: {
                'get': function() {
                    return CubicBezier;
                },
                enumerable: true
            }
        });
    });
    define("@rmlibrary/path2d/src/Path2DPolyfill.js", function(require, exports, module) {
        var __spreadArrays = (this && this.__spreadArrays) || function() {
            var arguments$1 = arguments;

            for (var s = 0, i = 0, il = arguments.length; i < il; i++) {
                s += arguments$1[i].length;
            }
            for (var r = Array(s), k = 0, i = 0; i < il; i++) {
                for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) {
                    r[k] = a[j];
                }
            }
            return r;
        };
        var Path2D = /** @class */ (function() {
            function Path2D() {
                this._path = [];
            }
            Path2D.prototype.moveTo = function(x, y) {
                this._path.push({
                    t: "m",
                    args: [x, y]
                });
            };
            Path2D.prototype.lineTo = function(x, y) {
                this._path.push({
                    t: "l",
                    args: [x, y]
                });
            };
            Path2D.prototype.arc = function(x, y, radius, startAngle, endAngle, anticlockwise) {
                if (anticlockwise === void 0) {
                    anticlockwise = false;
                }
                this._path.push({
                    t: "a",
                    args: [x, y, radius, startAngle, endAngle, anticlockwise]
                });
            };
            Path2D.prototype.closePath = function() {
                this._path.push({
                    t: "z"
                });
            };
            Path2D.prototype.drawToContext = function(ctx) {
                ctx.beginPath();
                this._path.forEach(function(op) {
                    switch (op.t) {
                        case "m":
                            ctx.moveTo.apply(ctx, __spreadArrays(op.args));
                            break;
                        case "l":
                            ctx.lineTo.apply(ctx, __spreadArrays(op.args));
                            break;
                        case "a":
                            ctx.arc.apply(ctx, __spreadArrays(op.args));
                            break;
                        case "z":
                            ctx.closePath();
                            break;
                    }
                });
            };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            Path2D.polyfill = function(p) {
                if (!p) {
                    return Path2D;
                }
                var CanvasRenderingContext2DisPointInPath = p.isPointInPath;
                p.isPointInPath = function() {
                    var arguments$1 = arguments;

                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments$1[_i];
                    }
                    if (args[0] instanceof Path2D) {
                        if (!CanvasRenderingContext2DisPointInPath) {
                            return false;
                        } // Not supported in PDF
                        this.save();
                        args[0].drawToContext(this);
                        var r = CanvasRenderingContext2DisPointInPath.apply(this, args.slice(1));
                        this.restore();
                        return r;
                    } else {
                        return CanvasRenderingContext2DisPointInPath.apply(this, args);
                    }
                };
                var CanvasRenderingContext2DisPointInStroke = p.isPointInStroke;
                p.isPointInStroke = function() {
                    var arguments$1 = arguments;

                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments$1[_i];
                    }
                    if (args[0] instanceof Path2D) {
                        if (!CanvasRenderingContext2DisPointInStroke) {
                            return false;
                        } // Not supported in PDF
                        this.save();
                        args[0].drawToContext(this);
                        var r = CanvasRenderingContext2DisPointInStroke.apply(this, args.slice(1));
                        this.restore();
                        return r;
                    } else {
                        return CanvasRenderingContext2DisPointInStroke.apply(this, args);
                    }
                };
                var CanvasRenderingContext2DFill = p.fill;
                p.fill = function() {
                    var arguments$1 = arguments;

                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments$1[_i];
                    }
                    if (args[0] instanceof Path2D) {
                        this.save();
                        args[0].drawToContext(this);
                        CanvasRenderingContext2DFill.apply(this, args.slice(1));
                        this.restore();
                    } else {
                        return CanvasRenderingContext2DFill.apply(this, args);
                    }
                };
                var CanvasRenderingContext2DStroke = p.stroke;
                p.stroke = function() {
                    var arguments$1 = arguments;

                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments$1[_i];
                    }
                    if (args[0] instanceof Path2D) {
                        this.save();
                        args[0].drawToContext(this);
                        CanvasRenderingContext2DStroke.apply(this, args.slice(1));
                        this.restore();
                    } else {
                        return CanvasRenderingContext2DStroke.apply(this, args);
                    }
                };
                return Path2D;
            };
            return Path2D;
        }());
        var DEFAULT_EXPORT = Path2D;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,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ZXJmYWNlIFBhdGgyRENvbnN0cnVjdG9yIHtcclxuICAgIG5ldyAoKTogUGF0aDJEO1xyXG59XHJcblxyXG5pbnRlcmZhY2UgTW92ZU9wIHtcclxuICAgIHQ6IFwibVwiO1xyXG4gICAgYXJnczogW251bWJlciwgbnVtYmVyXTtcclxufVxyXG5pbnRlcmZhY2UgTGluZU9wIHtcclxuICAgIHQ6IFwibFwiO1xyXG4gICAgYXJnczogW251bWJlciwgbnVtYmVyXTtcclxufVxyXG5pbnRlcmZhY2UgQXJjT3Age1xyXG4gICAgdDogXCJhXCI7XHJcbiAgICBhcmdzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIGJvb2xlYW5dO1xyXG59XHJcbmludGVyZmFjZSBDbG9zZU9wIHtcclxuICAgIHQ6IFwielwiO1xyXG59XHJcblxyXG50eXBlIE9wZXJhdGlvbiA9IE1vdmVPcCB8IExpbmVPcCB8IEFyY09wIHwgQ2xvc2VPcDtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBhdGgyRCB7XHJcbiAgICBwcml2YXRlIF9wYXRoOiBPcGVyYXRpb25bXSA9IFtdO1xyXG5cclxuICAgIHB1YmxpYyBtb3ZlVG8oeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLl9wYXRoLnB1c2goeyB0OiBcIm1cIiwgYXJnczogW3gsIHldIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBsaW5lVG8oeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLl9wYXRoLnB1c2goeyB0OiBcImxcIiwgYXJnczogW3gsIHldIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBhcmMoXHJcbiAgICAgICAgeDogbnVtYmVyLFxyXG4gICAgICAgIHk6IG51bWJlcixcclxuICAgICAgICByYWRpdXM6IG51bWJlcixcclxuICAgICAgICBzdGFydEFuZ2xlOiBudW1iZXIsXHJcbiAgICAgICAgZW5kQW5nbGU6IG51bWJlcixcclxuICAgICAgICBhbnRpY2xvY2t3aXNlID0gZmFsc2UsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICB0aGlzLl9wYXRoLnB1c2goeyB0OiBcImFcIiwgYXJnczogW3gsIHksIHJhZGl1cywgc3RhcnRBbmdsZSwgZW5kQW5nbGUsIGFudGljbG9ja3dpc2VdIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBjbG9zZVBhdGgoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5fcGF0aC5wdXNoKHsgdDogXCJ6XCIgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBkcmF3VG9Db250ZXh0KGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKTogdm9pZCB7XHJcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgIHRoaXMuX3BhdGguZm9yRWFjaChvcCA9PiB7XHJcbiAgICAgICAgICAgIHN3aXRjaCAob3AudCkge1xyXG4gICAgICAgICAgICAgICAgY2FzZSBcIm1cIjpcclxuICAgICAgICAgICAgICAgICAgICBjdHgubW92ZVRvLmFwcGx5KGN0eCwgWy4uLm9wLmFyZ3NdKTtcclxuICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgIGNhc2UgXCJsXCI6XHJcbiAgICAgICAgICAgICAgICAgICAgY3R4LmxpbmVUby5hcHBseShjdHgsIFsuLi5vcC5hcmdzXSk7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICBjYXNlIFwiYVwiOlxyXG4gICAgICAgICAgICAgICAgICAgIGN0eC5hcmMuYXBwbHkoY3R4LCBbLi4ub3AuYXJnc10pO1xyXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICAgICAgY2FzZSBcInpcIjpcclxuICAgICAgICAgICAgICAgICAgICBjdHguY2xvc2VQYXRoKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxyXG4gICAgcHVibGljIHN0YXRpYyBwb2x5ZmlsbChwOiBhbnkpOiBQYXRoMkRDb25zdHJ1Y3RvciB7XHJcbiAgICAgICAgaWYgKCFwKSByZXR1cm4gUGF0aDJEO1xyXG5cclxuICAgICAgICBjb25zdCBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRpc1BvaW50SW5QYXRoID0gcC5pc1BvaW50SW5QYXRoO1xyXG4gICAgICAgIHAuaXNQb2ludEluUGF0aCA9IGZ1bmN0aW9uKHRoaXM6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgLi4uYXJnczogdW5rbm93bltdKTogYm9vbGVhbiB7XHJcbiAgICAgICAgICAgIGlmIChhcmdzWzBdIGluc3RhbmNlb2YgUGF0aDJEKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIUNhbnZhc1JlbmRlcmluZ0NvbnRleHQyRGlzUG9pbnRJblBhdGgpIHJldHVybiBmYWxzZTsgLy8gTm90IHN1cHBvcnRlZCBpbiBQREZcclxuICAgICAgICAgICAgICAgIHRoaXMuc2F2ZSgpO1xyXG4gICAgICAgICAgICAgICAgYXJnc1swXS5kcmF3VG9Db250ZXh0KHRoaXMpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgciA9IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRGlzUG9pbnRJblBhdGguYXBwbHkodGhpcywgYXJncy5zbGljZSgxKSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlc3RvcmUoKTtcclxuICAgICAgICAgICAgICAgIHJldHVybiByO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRGlzUG9pbnRJblBhdGguYXBwbHkodGhpcywgYXJncyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBjb25zdCBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRpc1BvaW50SW5TdHJva2UgPSBwLmlzUG9pbnRJblN0cm9rZTtcclxuICAgICAgICBwLmlzUG9pbnRJblN0cm9rZSA9IGZ1bmN0aW9uKHRoaXM6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgLi4uYXJnczogdW5rbm93bltdKTogYm9vbGVhbiB7XHJcbiAgICAgICAgICAgIGlmIChhcmdzWzBdIGluc3RhbmNlb2YgUGF0aDJEKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIUNhbnZhc1JlbmRlcmluZ0NvbnRleHQyRGlzUG9pbnRJblN0cm9rZSkgcmV0dXJuIGZhbHNlOyAvLyBOb3Qgc3VwcG9ydGVkIGluIFBERlxyXG4gICAgICAgICAgICAgICAgdGhpcy5zYXZlKCk7XHJcbiAgICAgICAgICAgICAgICBhcmdzWzBdLmRyYXdUb0NvbnRleHQodGhpcyk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCByID0gQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEaXNQb2ludEluU3Ryb2tlLmFwcGx5KHRoaXMsIGFyZ3Muc2xpY2UoMSkpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZXN0b3JlKCk7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gcjtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRpc1BvaW50SW5TdHJva2UuYXBwbHkodGhpcywgYXJncyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBjb25zdCBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRGaWxsID0gcC5maWxsO1xyXG4gICAgICAgIHAuZmlsbCA9IGZ1bmN0aW9uKHRoaXM6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgLi4uYXJnczogdW5rbm93bltdKTogdm9pZCB7XHJcbiAgICAgICAgICAgIGlmIChhcmdzWzBdIGluc3RhbmNlb2YgUGF0aDJEKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnNhdmUoKTtcclxuICAgICAgICAgICAgICAgIGFyZ3NbMF0uZHJhd1RvQ29udGV4dCh0aGlzKTtcclxuICAgICAgICAgICAgICAgIENhbnZhc1JlbmRlcmluZ0NvbnRleHQyREZpbGwuYXBwbHkodGhpcywgYXJncy5zbGljZSgxKSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlc3RvcmUoKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRGaWxsLmFwcGx5KHRoaXMsIGFyZ3MpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgY29uc3QgQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEU3Ryb2tlID0gcC5zdHJva2U7XHJcbiAgICAgICAgcC5zdHJva2UgPSBmdW5jdGlvbih0aGlzOiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIC4uLmFyZ3M6IHVua25vd25bXSk6IHZvaWQge1xyXG4gICAgICAgICAgICBpZiAoYXJnc1swXSBpbnN0YW5jZW9mIFBhdGgyRCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zYXZlKCk7XHJcbiAgICAgICAgICAgICAgICBhcmdzWzBdLmRyYXdUb0NvbnRleHQodGhpcyk7XHJcbiAgICAgICAgICAgICAgICBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRTdHJva2UuYXBwbHkodGhpcywgYXJncy5zbGljZSgxKSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlc3RvcmUoKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkRTdHJva2UuYXBwbHkodGhpcywgYXJncyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICByZXR1cm4gUGF0aDJEO1xyXG4gICAgfVxyXG59XHJcbiJdfQ==

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/path2d/src/Path2D.js", function(require, exports, module) {
        var Path2DPolyfilljs = require("./Path2DPolyfill.js")

        var g;
        try {
            g = window;
        } catch (e) {
            g = null;
        }

        var _Path2D =
            (g && g.Path2D) || Path2DPolyfilljs.default.polyfill(g && g.CanvasRenderingContext2D && g.CanvasRenderingContext2D.prototype);

        var DEFAULT_EXPORT = _Path2D;

        // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
        function patchContext(ctx) {
            Path2DPolyfilljs.default.polyfill(Object.getPrototypeOf(ctx));
        }

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            },
            patchContext: {
                value: patchContext,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/path2d", ["@rmlibrary/path2d/src/index.js"], function(d) {
        return d;
    });
    define("@rmlibrary/path2d/src/index.js", function(require, exports, module) {
        var Path2Djs = require("./Path2D.js")
        var DEFAULT_EXPORT = Path2Djs.default;

        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9pbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLE1BQU0sTUFBTSxhQUFhLENBQUM7QUFDakMsZUFBZSxNQUFNLENBQUM7QUFDdEIsT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLGFBQWEsQ0FBQyIsImZpbGUiOiJzcmMvaW5kZXguanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUGF0aDJEIGZyb20gXCIuL1BhdGgyRC5qc1wiO1xyXG5leHBvcnQgZGVmYXVsdCBQYXRoMkQ7XHJcbmV4cG9ydCB7IHBhdGNoQ29udGV4dCB9IGZyb20gXCIuL1BhdGgyRC5qc1wiO1xyXG4iXX0=

        Object.defineProperties(exports, {
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            },
            patchContext: {
                'get': function() {
                    return Path2Djs_1.patchContext;
                },
                enumerable: true
            }
        });
    });
    define("@rmlibrary/graph/src/graph.js", function(require, exports, module) {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        /* eslint-disable @typescript-eslint/no-unused-vars */
        var rmlibrary_path2d = require("@rmlibrary/path2d")
        var Point = /** @class */ (function() {
            function Point(x, y, drawCallback) {
                this.x = x;
                this.y = y;
                this.coords = {
                    x1: 0,
                    x2: 0,
                    y1: 0,
                    y2: 0,
                    xValOnGraph: 0,
                    yValOnGraph: 0,
                };
                if (drawCallback !== undefined) {
                    this.drawCallback = drawCallback;
                }
            }
            return Point;
        }());

        /**
         * isLine: Checks whether the passed object implements ILine
         * @param {ILine | IBar | IDashedLine} obj: object being checked
         */
        function isLine(obj) {
            return obj.type === "line";
        }
        /**
         * isBar: Checks whether the passed object implements IBar
         * @param {ILine | IBar | IDashedLine} obj: object being checked
         */
        function isBar(obj) {
            return obj.type === "bar";
        }
        /**
         * isDashedLine: Checks whether the passed object implements IDashedLine
         * @param {ILine | IBar | IDashedLine} obj: object being checked
         */
        function isDashedLine(obj) {
            return obj.type === "dashedLine";
        }
        /**
         * isNumber: Checks whether the passed object is a Number
         * @param {number | string} obj: object being checked
         */
        function isNumber(obj) {
            return !isNaN(Number(obj));
        }

        function isIEorOldEdge() {
            var userAgent = navigator.userAgent;
            if (userAgent.indexOf("Edge")) {
                var edgeVersion = Number(userAgent.slice(userAgent.indexOf("Edge") + 5));
                if (edgeVersion < 79) {
                    return true;
                }
            }
            return userAgent.indexOf("Trident") !== -1;
        }
        /**
         * createAccessibilityTable: Creates a table representing each data point on the graph for screen readers
         * @param {IGraphOptions} options: options for the graph
         * @param {(ILine | IBar | IDashedLine)[]} dataSet: Array containing each series of either lines, dashed lines, or bars
         * @param {HTMLElement} accessibilityTableDiv: Div that the table is placed in
         */
        function createAccessibilityTable(options, css, dataSet, accessibilityTableDiv) {
            var numSeries = dataSet.length;
            var clustered = options.axisOptions.xAxis.clusterNames;
            var xPoints = dataSet[0] ? dataSet[0].points.length : 0;
            var tr, td, th;
            var table = document.createElement("TABLE");
            table.setAttribute("id", options.title + "-table-content");
            table.border = "1";
            if (numSeries > 0) {
                for (var i = -1; i < numSeries; i++) {
                    if (i === -1) {
                        tr = document.createElement("TR");
                        table.appendChild(tr);
                        if (options.axisOptions.xAxis.name.length !== 0) {
                            th = document.createElement("TH");
                            th.setAttribute("scope", "col");
                            th.appendChild(document.createTextNode(options.axisOptions.xAxis.name));
                            tr.appendChild(th);
                        }
                        for (var j = 0; j < xPoints; j++) {
                            tr = document.createElement("TR");
                            table.appendChild(tr);
                            th = document.createElement("TH");
                            th.setAttribute("scope", "row");
                            if (clustered) {
                                th.appendChild(document.createTextNode(options.axisOptions.xAxis.clusterNames[j]));
                            } else if (css.axisCss.numbers.xFormat) {
                                var num = css.axisCss.numbers.xFormatForAccTable ?
                                    css.axisCss.numbers.xFormatForAccTable(dataSet[i + 1].points[j].x) :
                                    css.axisCss.numbers.xFormat(dataSet[i + 1].points[j].x);
                                th.appendChild(document.createTextNode(num));
                            } else {
                                th.appendChild(document.createTextNode(j.toString()));
                            }
                            if (th.innerText.length !== 0) {
                                tr.appendChild(th);
                            }
                        }
                    } else {
                        xPoints = dataSet[0] ?
                            dataSet[0].points.length :
                            clustered ?
                            options.axisOptions.xAxis.clusterNames.length :
                            dataSet[i].points.length;
                        for (var j = 0; j < xPoints; j++) {
                            if (j === 0) {
                                if (dataSet[i].name.length !== 0) {
                                    th = document.createElement("TH");
                                    th.setAttribute("scope", "col");
                                    th.appendChild(document.createTextNode(dataSet[i].name));
                                    table.getElementsByTagName("tr")[j].appendChild(th);
                                }
                            }
                            td = document.createElement("TD");
                            var yValue = Number((css.axisCss.numbers.offsetValuesForAccTable ?
                                css.axisCss.numbers.offsetValuesForAccTable(dataSet[i].points[j].y) :
                                dataSet[i].points[j].y).toFixed(2));
                            var formattedValue = css.axisCss.numbers.formatYValuesForAccTable ?
                                css.axisCss.numbers.formatYValuesForAccTable(yValue) :
                                yValue.toString();
                            td.appendChild(document.createTextNode(formattedValue));
                            table.getElementsByTagName("tr")[j + 1].appendChild(td);
                        }
                    }
                }
            }
            accessibilityTableDiv.appendChild(table);
        }
        /**
         * setUpEventListeners: Sets up all the event listeners for the graph
         * @param {HTMLCanvasElement} canvas: Canvas where event listeners would interact with
         * @param {IEvents} events: Events to attatch to event listeners
         * @param {(ILine | IBar | IDashedLine)[]} dataSet: Array containing each series of either lines, dashed lines, or bars
         */
        function setUpEventListeners(canvas, events, dataSet, pixelRatio) {
            if (events) {
                if (!canvas.graphEvents) {
                    canvas.graphEvents = {};
                }
                if (canvas.graphEvents && canvas.graphEvents.mousemoveEvent) {
                    canvas.removeEventListener("mousemove", canvas.graphEvents.mousemoveEvent);
                }
                if (canvas.graphEvents && canvas.graphEvents.mousedownEvent) {
                    canvas.removeEventListener("mousedown", canvas.graphEvents.mousedownEvent);
                    document.removeEventListener("touchstart", canvas.graphEvents.mousedownEvent);
                }
                if (canvas.graphEvents && canvas.graphEvents.mouseleaveEvent) {
                    canvas.removeEventListener("mouseleave", canvas.graphEvents.mouseleaveEvent);
                    document.removeEventListener("touchend", canvas.graphEvents.mouseleaveEvent);
                }
                canvas.graphEvents.mousedownEvent = function(e) {
                    var rect = canvas.getBoundingClientRect();
                    var userX = e instanceof MouseEvent ? e.clientX - rect.left : e.touches ? e.touches[0].clientX - rect.left : 0;
                    var userY = e instanceof MouseEvent ? e.clientY - rect.top : e.touches ? e.touches[0].clientY - rect.top : 0;
                    var numData = dataSet.length;
                    var numPoints = 0;
                    var onData = false;
                    var ctx = canvas.getContext("2d");
                    var lineDataSets = dataSet.filter(function(series) {
                        return isLine(series);
                    });
                    lineDataSets = lineDataSets.reverse();
                    var pathList = isIEorOldEdge() ? canvas.iePathList : canvas.pathList;
                    for (var i = 0; i < lineDataSets.length; i++) {
                        if (lineDataSets[i].enableLineHover) {
                            ctx.lineWidth = lineDataSets[i].css.width + 10 * devicePixelRatio;
                            if ((ctx.isPointInStroke &&
                                    ctx.isPointInStroke(pathList[lineDataSets.length - i - 1], userX * pixelRatio, userY * pixelRatio)) ||
                                (isIEorOldEdge() &&
                                    ctx.isPointInPath(pathList[lineDataSets.length - i - 1], userX * pixelRatio, userY * pixelRatio))) {
                                onData = true;
                                events.clickOn(lineDataSets[i].name, userX, userY, userX, userY, userX, userY, true);
                                numPoints = lineDataSets[i].points.length;
                                if (lineDataSets[i].enableHoverOnAllPoints) {
                                    for (var j = 0; j < numPoints; j++) {
                                        if (lineDataSets[i].points[j].coords.x1 !== 0 &&
                                            lineDataSets[i].points[j].coords.x2 !== 0 &&
                                            lineDataSets[i].points[j].coords.y1 !== 0 &&
                                            lineDataSets[i].points[j].coords.y2 !== 0) {
                                            events.clickOn(lineDataSets[i].name, lineDataSets[i].points[j].x, lineDataSets[i].points[j].y, userX, userY, lineDataSets[i].points[j].coords.xValOnGraph, lineDataSets[i].points[j].coords.yValOnGraph, false);
                                        }
                                    }
                                }
                                break;
                            }
                        }
                    }
                    for (var i = 0; i < numData; i++) {
                        numPoints = dataSet[i].points.length;
                        for (var j = 0; j < numPoints; j++) {
                            var y1 = Math.min(dataSet[i].points[j].coords.y2, dataSet[i].points[j].coords.y1);
                            var y2 = Math.max(dataSet[i].points[j].coords.y2, dataSet[i].points[j].coords.y1);
                            if (userX >= dataSet[i].points[j].coords.x1 &&
                                userX <= dataSet[i].points[j].coords.x2 &&
                                userY >= y1 &&
                                userY <= y2) {
                                onData = true;
                                events.clickOn(dataSet[i].name, dataSet[i].points[j].x, dataSet[i].points[j].y, userX, userY, dataSet[i].points[j].coords.xValOnGraph, dataSet[i].points[j].coords.yValOnGraph, false);
                                return;
                            }
                        }
                    }
                    if (!onData && events.clickOff) {
                        events.clickOff(userX, userY);
                    }
                };
                canvas.graphEvents.mousemoveEvent = function(e) {
                    var rect = canvas.getBoundingClientRect();
                    var userX = e instanceof MouseEvent ? e.clientX - rect.left : e.touches ? e.touches[0].clientX - rect.left : 0;
                    var userY = e instanceof MouseEvent ? e.clientY - rect.top : e.touches ? e.touches[0].clientY - rect.top : 0;
                    var numData = dataSet.length;
                    var numPoints = 0;
                    var onData = false;
                    var ctx = canvas.getContext("2d");
                    var lineDataSets = dataSet.filter(function(series) {
                        return isLine(series);
                    });
                    lineDataSets = lineDataSets.reverse();
                    var pathList = isIEorOldEdge() ? canvas.iePathList : canvas.pathList;
                    for (var i = 0; i < lineDataSets.length; i++) {
                        if (lineDataSets[i].enableLineHover) {
                            ctx.lineWidth = lineDataSets[i].css.width + 10 * devicePixelRatio;
                            if ((ctx.isPointInStroke &&
                                    ctx.isPointInStroke(pathList[lineDataSets.length - i - 1], userX * pixelRatio, userY * pixelRatio)) ||
                                (isIEorOldEdge() &&
                                    ctx.isPointInPath(pathList[lineDataSets.length - i - 1], userX * pixelRatio, userY * pixelRatio))) {
                                onData = true;
                                events.hoverOn(lineDataSets[i].name, userX, userY, userX, userY, userX, userY, true);
                                numPoints = lineDataSets[i].points.length;
                                if (lineDataSets[i].enableHoverOnAllPoints) {
                                    for (var j = 0; j < numPoints; j++) {
                                        if (lineDataSets[i].points[j].coords.x1 !== 0 &&
                                            lineDataSets[i].points[j].coords.x2 !== 0 &&
                                            lineDataSets[i].points[j].coords.y1 !== 0 &&
                                            lineDataSets[i].points[j].coords.y2 !== 0) {
                                            events.hoverOn(lineDataSets[i].name, lineDataSets[i].points[j].x, lineDataSets[i].points[j].y, userX, userY, lineDataSets[i].points[j].coords.xValOnGraph, lineDataSets[i].points[j].coords.yValOnGraph, false);
                                        }
                                    }
                                }
                                break;
                            }
                        }
                    }
                    for (var i = 0; i < numData; i++) {
                        numPoints = dataSet[i].points.length;
                        for (var j = 0; j < numPoints; j++) {
                            var y1 = Math.min(dataSet[i].points[j].coords.y2, dataSet[i].points[j].coords.y1);
                            var y2 = Math.max(dataSet[i].points[j].coords.y2, dataSet[i].points[j].coords.y1);
                            if (userX >= dataSet[i].points[j].coords.x1 &&
                                userX <= dataSet[i].points[j].coords.x2 &&
                                userY >= y1 &&
                                userY <= y2) {
                                onData = true;
                                events.hoverOn(dataSet[i].name, dataSet[i].points[j].x, dataSet[i].points[j].y, userX, userY, dataSet[i].points[j].coords.xValOnGraph, dataSet[i].points[j].coords.yValOnGraph, false);
                                return;
                            }
                        }
                    }
                    if (!onData && events.hoverOff) {
                        events.hoverOff(userX, userY);
                    }
                };
                canvas.graphEvents.mouseleaveEvent = function(e) {
                    if (e instanceof MouseEvent && events.hoverOff) {
                        events.hoverOff(0, 0);
                    } else if (events.clickOff) {
                        events.clickOff(0, 0);
                    }
                };
                canvas.addEventListener("mousedown", canvas.graphEvents.mousedownEvent);
                document.addEventListener("touchstart", canvas.graphEvents.mousedownEvent);
                canvas.addEventListener("mousemove", canvas.graphEvents.mousemoveEvent);
                canvas.addEventListener("mouseleave", canvas.graphEvents.mouseleaveEvent);
                document.addEventListener("touchend", canvas.graphEvents.mouseleaveEvent);
            }
        }
        /**
         * drawGrid: Draws the graph's grid lines and writes in the axis metrics
         * @param {CanvasRenderingContext2D} ctx: Used to draw on canvas
         * @param {number} width: canvas width
         * @param {number} height: canvas height
         * @param {IAxisCss} css: styling for the x and y axis
         * @param {IPadding} padding: padding options
         * @param {IAxisOptions} axisOptions: axis options
         * @param {boolean} hasBars: whether the graph has bars
         */
        function drawGrid(ctx, width, height, css, padding, axisOptions, hasBars, offset) {
            var xNumTicks = axisOptions.xAxis.clusterNames ? axisOptions.xAxis.clusterNames.length : axisOptions.xAxis.ticks;
            var yNumTicks = axisOptions.yAxis.clusterNames ? axisOptions.yAxis.clusterNames.length : axisOptions.yAxis.ticks;
            var xGap = hasBars ?
                (width - padding.left - padding.right) / xNumTicks :
                (width - padding.left - padding.right) / (xNumTicks - 1); // Distance between each x-axis tick
            var yGap = (height - padding.top - padding.bottom) / (yNumTicks - 1); // Distance between each y-axis tick without any offset
            var xAlign = hasBars ? xGap / 2 : 0; // to centre x-axis for bar graphs
            var halfGapVal = yGap / 2;
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yNumTicks - 1);
            for (var i = 0; i < xNumTicks; i++) {
                ctx.fillStyle = css.numbers.colour;
                ctx.lineWidth = css.gridLineWidth;
                // Fix implementation for drawing x-gridlines when there are bars (kinda hacky)
                // Only draw gridline if it's the axis line, or if indicated in options
                if (axisOptions.xAxis.drawGridLines || i === 0) {
                    if (i === 0) {
                        if (axisOptions.xAxis.drawGridLines && hasBars) {
                            ctx.lineWidth = css.gridLineWidth;
                            ctx.strokeStyle = css.gridLineColour;
                            ctx.beginPath();
                            // Draw first gridline
                            var x = Math.round(xGap * i + padding.left + xAlign);
                            ctx.moveTo(x, height - padding.bottom);
                            ctx.lineTo(x, padding.top);
                            // Draw last line
                            ctx.moveTo(width - padding.right, height - padding.bottom);
                            ctx.lineTo(width - padding.right, padding.top);
                            ctx.stroke();
                        } else if (axisOptions.xAxis.drawTicks && hasBars) {
                            if (axisOptions.xAxis.includeOnlyFirstAndLastTick ||
                                (axisOptions.xAxis.includeTicks && axisOptions.xAxis.includeTicks.indexOf(i) !== -1) ||
                                (!axisOptions.xAxis.includeOnlyFirstAndLastTick &&
                                    !axisOptions.xAxis.removeOnlyFirstAndLastTick)) {
                                if (!(axisOptions.xAxis.removeTicks && axisOptions.xAxis.removeTicks.indexOf(i) !== -1)) {
                                    ctx.lineWidth = css.gridLineWidth;
                                    ctx.strokeStyle = css.gridLineColour;
                                    var xPosition = Math.round(hasBars ? xGap * i + padding.left + xAlign : xGap * i + padding.left);
                                    var yPosition = Math.round(height - padding.bottom);
                                    axisOptions.xAxis.drawTicks(ctx, xPosition, yPosition);
                                }
                            }
                        }
                    } else {
                        // Rounding to prevent the canvas drawing the lines twice as wide as they are
                        var x = Math.round(xGap * i + padding.left + xAlign);
                        ctx.beginPath();
                        if (hasBars) {
                            ctx.moveTo(x, height - padding.bottom);
                            ctx.lineTo(x, padding.top);
                        } else {
                            ctx.moveTo(x, height - padding.bottom);
                            ctx.lineTo(x, padding.top);
                        }
                        ctx.stroke();
                    }
                } else if (axisOptions.xAxis.drawTicks) {
                    if ((axisOptions.xAxis.includeOnlyFirstAndLastTick && (i === 0 || i === xNumTicks - 1)) ||
                        (axisOptions.xAxis.removeOnlyFirstAndLastTick && i > 0 && i < xNumTicks - 1) ||
                        (axisOptions.xAxis.includeTicks && axisOptions.xAxis.includeTicks.indexOf(i) !== -1) ||
                        (!axisOptions.xAxis.includeOnlyFirstAndLastTick && !axisOptions.xAxis.removeOnlyFirstAndLastTick)) {
                        if (!(axisOptions.xAxis.removeTicks && axisOptions.xAxis.removeTicks.indexOf(i) !== -1)) {
                            ctx.lineWidth = css.gridLineWidth;
                            ctx.strokeStyle = css.gridLineColour;
                            var xPosition = Math.round(hasBars ? xGap * i + padding.left + xAlign : xGap * i + padding.left);
                            var yPosition = Math.round(height - padding.bottom);
                            axisOptions.xAxis.drawTicks(ctx, xPosition, yPosition);
                        }
                    }
                }
            }
            // Draw y-axis gridlines and metrics
            for (var i = 0; i < yNumTicks; i++) {
                var yPosition = height - padding.bottom - yGap * i - yBottomOffset;
                if (axisOptions.yAxis.drawGridLines) {
                    ctx.lineWidth = css.gridLineWidth;
                    ctx.strokeStyle = css.gridLineColour;
                    if (!hasBars && i !== 0 && axisOptions.yAxis.gridStyle == "dashed") {
                        ctx.save();
                        ctx.beginPath();
                        ctx.setLineDash([1, 6]);
                        ctx.moveTo(padding.left, yPosition);
                        ctx.lineTo(width - padding.right, yPosition);
                        ctx.stroke();
                        ctx.restore();
                    } else if ((!hasBars && i !== 0) || hasBars) {
                        ctx.beginPath();
                        ctx.moveTo(padding.left, yPosition);
                        ctx.lineTo(width - padding.right, yPosition);
                        ctx.stroke();
                    }
                } else if (axisOptions.yAxis.drawTicks) {
                    if ((axisOptions.yAxis.includeOnlyFirstAndLastTick && (i === 0 || i === yNumTicks - 1)) ||
                        (axisOptions.yAxis.removeOnlyFirstAndLastTick && i > 0 && i < yNumTicks - 1) ||
                        (axisOptions.yAxis.includeTicks && axisOptions.yAxis.includeTicks.indexOf(i) !== -1) ||
                        (!axisOptions.yAxis.includeOnlyFirstAndLastTick && !axisOptions.yAxis.removeOnlyFirstAndLastTick)) {
                        if (!(axisOptions.yAxis.removeTicks && axisOptions.yAxis.removeTicks.indexOf(i) !== -1)) {
                            var xPosition = padding.left;
                            axisOptions.yAxis.drawTicks(ctx, xPosition, yPosition);
                        }
                    }
                }
            }
        }

        function drawAxesTicks(ctx, width, height, css, padding, axisOptions, hasBars, offset) {
            var xNumTicks = axisOptions.xAxis.clusterNames ? axisOptions.xAxis.clusterNames.length : axisOptions.xAxis.ticks;
            var yNumTicks = axisOptions.yAxis.clusterNames ? axisOptions.yAxis.clusterNames.length : axisOptions.yAxis.ticks;
            var xGap = hasBars ?
                (width - padding.left - padding.right) / xNumTicks :
                (width - padding.left - padding.right) / (xNumTicks - 1); // Distance between each x-axis tick
            var yGap = (height - padding.top - padding.bottom) / (yNumTicks - 1); // Distance between each y-axis tick without any offset
            var xAlign = hasBars ? xGap / 2 : 0; // to centre x-axis for bar graphs
            var halfGapVal = yGap / 2;
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yNumTicks - 1);
            var currMetric = ""; // Tracks the current number being drawn on
            var fontSize = isNumber(css.numbers.size) ? css.numbers.size.toString() + "px" : css.numbers.size;
            // Draw x-axis gridlines and metrics
            var xAxisFontWeight = css.numbers.xAxisWeight ? css.numbers.xAxisWeight : "normal";
            var xAxisFontName = css.numbers.xAxisFont ? css.numbers.xAxisFont : css.numbers.font;
            ctx.font = xAxisFontWeight + " " + fontSize + " " + xAxisFontName;
            for (var i = 0; i < xNumTicks; i++) {
                if (axisOptions.xAxis.clusterNames) {
                    currMetric = axisOptions.xAxis.clusterNames[i];
                } else {
                    var xScaleInterval = (axisOptions.xAxis.range[1] - axisOptions.xAxis.range[0]) / (xNumTicks - 1); // Increase in x metrics (e.g 5, 10, 15...)
                    currMetric = css.numbers.xFormat ?
                        css.numbers.xFormat(axisOptions.xAxis.range[0] + xScaleInterval * i) :
                        (axisOptions.xAxis.range[0] + xScaleInterval * i).toString();
                }
                ctx.textAlign = "center";
                ctx.textBaseline = "top";
                ctx.fillStyle = css.numbers.colour;
                if ((axisOptions.xAxis.includeOnlyFirstAndLastTick && (i === 0 || i === xNumTicks - 1)) ||
                    (axisOptions.xAxis.removeOnlyFirstAndLastTick && i > 0 && i < xNumTicks - 1) ||
                    (axisOptions.xAxis.includeTicks && axisOptions.xAxis.includeTicks.indexOf(i) !== -1) ||
                    (!axisOptions.xAxis.includeOnlyFirstAndLastTick && !axisOptions.xAxis.removeOnlyFirstAndLastTick)) {
                    if (!(axisOptions.xAxis.removeTicks && axisOptions.xAxis.removeTicks.indexOf(i) !== -1)) {
                        if (css.numbers.xDraw) {
                            css.numbers.xDraw(ctx, xGap * i + padding.left + xAlign, height - padding.bottom + css.numbers.padding.xAxis, currMetric.toString(), i);
                        } else {
                            ctx.fillText(currMetric.toString(), xGap * i + padding.left + xAlign, height - padding.bottom + css.numbers.padding.xAxis);
                        }
                    }
                }
            }
            // Draw y-axis gridlines and metrics
            var yAxisFontWeight = css.numbers.yAxisWeight ? css.numbers.yAxisWeight : "normal";
            var yAxisFontName = css.numbers.yAxisFont ? css.numbers.yAxisFont : css.numbers.font;
            ctx.font = yAxisFontWeight + " " + fontSize + " " + yAxisFontName;
            ctx.textAlign = "right";
            ctx.textBaseline = "middle";
            for (var i = 0; i < yNumTicks; i++) {
                var yPosition = height - padding.bottom - yGap * i - yBottomOffset;
                if (axisOptions.yAxis.clusterNames) {
                    currMetric = axisOptions.yAxis.clusterNames[i];
                } else {
                    var yScaleInterval = (axisOptions.yAxis.range[1] - axisOptions.yAxis.range[0]) / (yNumTicks - 1); // Increase in y metrics
                    currMetric = css.numbers.yFormat ?
                        css.numbers.yFormat(axisOptions.yAxis.range[0] + yScaleInterval * i) :
                        (axisOptions.yAxis.range[0] + yScaleInterval * i).toString();
                }
                ctx.fillStyle = css.numbers.colour;
                if ((axisOptions.yAxis.includeOnlyFirstAndLastTick && (i === 0 || i === yNumTicks - 1)) ||
                    (axisOptions.yAxis.removeOnlyFirstAndLastTick && i > 0 && i < yNumTicks - 1) ||
                    (axisOptions.yAxis.includeTicks && axisOptions.yAxis.includeTicks.indexOf(i) !== -1) ||
                    (!axisOptions.yAxis.includeOnlyFirstAndLastTick && !axisOptions.yAxis.removeOnlyFirstAndLastTick)) {
                    if (!(axisOptions.yAxis.removeTicks && axisOptions.yAxis.removeTicks.indexOf(i) !== -1)) {
                        if (css.numbers.yDraw) {
                            css.numbers.yDraw(ctx, padding.left - css.numbers.padding.yAxis, yPosition, currMetric.toString(), i);
                        } else {
                            ctx.fillText(currMetric.toString(), padding.left - css.numbers.padding.yAxis, yPosition);
                        }
                    }
                }
            }
        }
        /**
         * drawXAxis: draws the graph's x and y axes
         * @param ctx used to draw on canvas
         * @param width width of the canvas
         * @param height height of the canvas
         * @param css axisCss used to draw the axes
         * @param padding padding used in axes length and position
         */
        function drawXAxis(ctx, width, height, css, padding) {
            ctx.save();
            ctx.strokeStyle = css.axisLineColour;
            ctx.lineWidth = css.axisLineWidth;
            // Drawing the x axis
            ctx.beginPath();
            ctx.moveTo(padding.left, height - padding.bottom);
            ctx.lineTo(width - padding.right, height - padding.bottom);
            ctx.stroke();
            ctx.restore();
        }
        /**
         * drawYAxis: draws the graph's x and y axes
         * @param ctx used to draw on canvas
         * @param width width of the canvas
         * @param height height of the canvas
         * @param css axisCss used to draw the axes
         * @param padding padding used in axes length and position
         */
        function drawYAxis(ctx, width, height, css, padding) {
            ctx.save();
            ctx.strokeStyle = css.axisLineColour;
            ctx.lineWidth = css.axisLineWidth;
            ctx.beginPath();
            ctx.moveTo(padding.left, height - padding.bottom);
            ctx.lineTo(padding.left, padding.top);
            ctx.stroke();
            ctx.restore();
        }
        /**
         * drawTitles: Draws in the graph's main title and axis labels
         * @param {CanvasRenderingContext2D} ctx: Used to draw on canvas
         * @param {number} width: canvas width
         * @param {number} height: canvas height
         * @param {IPadding} padding: padding options
         * @param {ITitleCss} padding: styling options for the graph's title
         * @param {IAxisCss} css: styling for the x and y axis
         * @param {string} titleText: title of the graph
         * @param {string} xText: x axis label
         * @param {string} yText: y axis label
         */
        function drawTitles(ctx, width, height, padding, title, css, titleText, xText, yText) {
            var fontSize;
            var titleAlign;
            var xLabelAlign;
            var xLabelVerticalAlign;
            var yLabelAlign;
            var yLabelHorizontalAlign;
            if (titleText) {
                var titleSize = isNumber(title.size) ? title.size.toString() + "px" : title.size;
                switch (title.textAlign) {
                    case "center":
                        titleAlign = width / 2;
                        break;
                    case "left":
                        titleAlign = padding.left;
                        break;
                    case "right":
                        titleAlign = width - padding.right;
                }
                // Draw title
                ctx.font = title.weight + " " + titleSize + " " + title.font;
                ctx.fillStyle = title.colour;
                if (title.textAlign) {
                    ctx.textAlign = title.textAlign;
                    ctx.fillText(titleText, titleAlign, padding.top / 2);
                } else {
                    ctx.fillText(titleText, title.xPos, title.yPos);
                }
            }
            if (xText || yText) {
                fontSize = isNumber(css.title.size) ? css.title.size.toString() + "px" : css.title.size;
            }
            if (xText) {
                switch (css.title.xLabelTextAlign) {
                    case "center":
                        xLabelAlign = padding.left + (width - padding.left - padding.right) / 2;
                        break;
                    case "left":
                        xLabelAlign = padding.left;
                        break;
                    case "right":
                        xLabelAlign = width - padding.right;
                }
                switch (css.title.xLabelTextVerticalAlign) {
                    case "center":
                        xLabelVerticalAlign = (height - padding.bottom + css.numbers.padding.xAxis) / 2;
                        break;
                    case "left":
                        xLabelVerticalAlign = height - padding.bottom + css.numbers.padding.xAxis;
                        break;
                    case "right":
                        xLabelVerticalAlign = height - parseInt(fontSize);
                        break;
                }
                // Draw x-label
                ctx.font = css.title.weight + " " + fontSize + " " + css.title.font;
                ctx.fillStyle = css.title.colour;
                ctx.textAlign = css.title.xLabelTextAlign;
                ctx.fillText(xText, xLabelAlign, xLabelVerticalAlign);
            }
            if (yText) {
                switch (css.title.yLabelTextAlign) {
                    case "center":
                        yLabelAlign = height / 2;
                        break;
                    case "left":
                        yLabelAlign = height - padding.bottom;
                        break;
                    case "right":
                        yLabelAlign = padding.top;
                }
                switch (css.title.yLabelTextHorizontalAlign) {
                    case "center":
                        yLabelHorizontalAlign = (padding.left - css.numbers.padding.yAxis) / 2;
                        break;
                    case "left":
                        yLabelHorizontalAlign = css.numbers.padding.yAxis / 2;
                        break;
                    case "right":
                        yLabelHorizontalAlign = padding.left - css.numbers.padding.yAxis;
                        break;
                }
                // Draw y-label
                ctx.font = css.title.weight + " " + fontSize + " " + css.title.font;
                ctx.fillStyle = css.title.colour;
                if (css.title.rotateYLabel) {
                    ctx.save();
                    ctx.translate(yLabelHorizontalAlign, yLabelAlign);
                    ctx.rotate((Math.PI * 3) / 2);
                    ctx.textAlign = css.title.yLabelTextAlign;
                    ctx.fillText(yText, 0, 0);
                    ctx.restore();
                } else {
                    ctx.textAlign = css.title.yLabelTextAlign;
                    ctx.fillText(yText, (padding.left - css.numbers.padding.yAxis) / 2, height / 2);
                }
            }
        }
        /**
         * addCoordToPoint: Attaches the pixel coordaintes onto each Point object
         * @param {Point} p: current point being handled
         * @param {number} x: x coordinate of the point's upper left corner
         * @param {number} y: y coordinate of the point's upper left corner
         * @param {number} width: point's width
         * @param {number} height: point's height
         * @param {number} xValOnGraph: point's height
         * @param {number} yValOnGraph: point's height
         */
        function addCoordToPoint(p, pixelRatio, x, y, width, height, xValOnGraph, yValOnGraph) {
            p.coords.x1 = x / pixelRatio;
            p.coords.x2 = (x + width) / pixelRatio;
            p.coords.y1 = y / pixelRatio;
            p.coords.y2 = (y + height) / pixelRatio;
            p.coords.xValOnGraph = xValOnGraph / pixelRatio;
            p.coords.yValOnGraph = yValOnGraph / pixelRatio;
        }
        /**
         * drawDashedLine: draws a dashed line which can be horizontal or vertical on the graph
         * @param ctx Used to draw on the canvas
         * @param width canvas width
         * @param height canvas height
         * @param padding padding used to position the lines appropriately in the graph
         * @param x the x value this line passes through
         * @param y the y value this line passes through
         * @param horizontal boolean value that draws a horizontal line when true
         */
        function drawDashedLine(ctx, width, height, padding, x, y, point, colour, lineWidth, shadow, dashLength, dashSpaceLength, horizontal, pixelRatio, enableLineHover) {
            ctx.save();
            ctx.beginPath();
            if (ctx.pdf) {
                var doc = ctx.pdf;
                doc.setLineDash([dashLength, dashSpaceLength], 0);
            } else if (ctx.setLineDash) {
                ctx.setLineDash([dashLength, dashSpaceLength]);
            }
            ctx.strokeStyle = colour;
            ctx.lineWidth = lineWidth;
            if (shadow) {
                ctx.shadowBlur = shadow.blur;
                ctx.shadowColor = shadow.shadowColor;
                ctx.shadowOffsetX = shadow.shadowOffsetX ? shadow.shadowOffsetX : 0;
                ctx.shadowOffsetY = shadow.shadowOffsetY ? shadow.shadowOffsetY : 0;
            }
            var hoverLineWidth = lineWidth < 10 * pixelRatio ? 10 * pixelRatio : lineWidth;
            if (horizontal) {
                var startX = padding.left;
                var endX = width - padding.right;
                ctx.moveTo(startX, Math.round(y));
                ctx.lineTo(endX, Math.round(y));
                ctx.stroke();
                if (enableLineHover) {
                    addCoordToPoint(point, pixelRatio, startX, y - hoverLineWidth / 2, width - padding.left - padding.right, hoverLineWidth, x, y);
                }
            } else {
                var startY = padding.top;
                var endY = height - padding.bottom;
                ctx.moveTo(Math.round(x), startY);
                ctx.lineTo(Math.round(x), endY);
                ctx.stroke();
                if (enableLineHover) {
                    addCoordToPoint(point, pixelRatio, x - hoverLineWidth / 2, startY, hoverLineWidth, height - padding.top - padding.bottom, x, y);
                }
            }
            if (ctx.pdf) {
                var doc = ctx.pdf;
                doc.setLineDash([], 0);
            } else if (ctx.setLineDash) {
                ctx.setLineDash([]);
            }
            ctx.restore();
        }
        /**
         * createInterpolant: returns a function used to interpolate values for smooth curved graph construction
         * @param {Point[]} points: The array of points for creating the points in-between each actual graph point
         */
        function createInterpolant(points) {
            if (points.length === 0) {
                return function() {
                    return 0;
                };
            }
            if (points.length === 1) {
                return function() {
                    return points[0].y;
                };
            }
            var deltaXs = [],
                deltaYs = [],
                slopes = [];
            for (var i = 0; i < points.length - 1; i++) {
                deltaXs[i] = points[i + 1].x - points[i].x;
                deltaYs[i] = points[i + 1].y - points[i].y;
                slopes[i] = deltaYs[i] / deltaXs[i];
            }
            var c1s = [slopes[0]],
                c2s = [],
                c3s = [];
            // Deg 1 coefficients
            for (var i = 0; i < deltaXs.length - 1; i++) {
                var m = slopes[i];
                var mNext = slopes[i + 1];
                if (m * mNext < 0) {
                    c1s.push(0);
                } else {
                    var dx = deltaXs[i];
                    var dxNext = deltaXs[i + 1];
                    var common = dx + dxNext;
                    c1s.push((3 * common) / ((common + dxNext) / m + (common + dx) / mNext));
                }
            }
            c1s.push(slopes[slopes.length - 1]);
            // Deg 2 and 3 coefficients
            for (var i = 0; i < c1s.length - 1; i++) {
                var m = slopes[i];
                var c1 = c1s[i];
                var common = c1 + c1s[i + 1] - 2 * m;
                c2s.push((m - c1 - common) / deltaXs[i]);
                c3s.push(common / (deltaXs[i] * deltaXs[i]));
            }
            // Interpolant function
            return function(x) {
                var length = points.length - 1;
                if (x === points[length].x) {
                    return points[length].y;
                }
                var low = 0,
                    mid, high = c3s.length - 1;
                while (low <= high) {
                    mid = Math.floor(0.5 * (low + high));
                    var xHere = points[mid].x;
                    if (xHere < x) {
                        low = mid + 1;
                    } else if (xHere > x) {
                        high = mid - 1;
                    } else {
                        return points[mid].y;
                    }
                }
                length = Math.max(0, high);
                var diff = x - points[length].x;
                var diffSq = diff * diff;
                return points[length].y + c1s[length] * diff + c2s[length] * diffSq + c3s[length] * diff * diffSq;
            };
        }
        /**
         * drawLine: Draws data points and connecting lines for the current line being passed in
         * @param {CanvasRenderingContext2D} ctx: Used to draw on canvas
         * @param {number} width: canvas width
         * @param {number} height: canvas height
         * @param {Point[]} points: Array storing each point on the line
         * @param {IPadding} padding: padding options
         * @param {ILine} currSeries: current line being drawn
         * @param {number} xTicks: number of ticks along the x-axis
         * @param {number[]} xRange: Range of x-axis values
         * @param {number[]} yRange: range of y-axis values
         * @param {boolean} hasBars: whether the graph has bars
         */
        function drawLine(ctx, width, height, points, padding, currSeries, xTicks, yTicks, xRange, yRange, pixelRatio, hasBars, offset) {
            ctx.save();
            var numPoints = points.length;
            if (!numPoints) {
                return;
            }
            var xInterval = hasBars ? (width - padding.left - padding.right) / xTicks : 0; // pixels between each x tick
            var yInterval = (height - padding.top - padding.bottom) / (yTicks - 1);
            var xGap = xRange ?
                (width - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                (width - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
            var xAlign = hasBars ? (width - padding.left - padding.right) / xTicks / 2 : 0; // Draws points according to x-axis alignment for bar graphs
            var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            var currX, currY, xMid, yMid, x1Control, x2Control, nextX, nextY; // used for drawing curves
            var bottomOfTheGraph = height - padding.bottom;
            var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            var yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
            yInterval = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yTicks - 1);
            var yOffset = yRange ? yRange[0] * yGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            ctx.fillStyle = currSeries.css.fillColour || currSeries.css.colour || "transparent";
            ctx.strokeStyle = currSeries.css.colour;
            ctx.lineWidth = currSeries.css.width;
            ctx.lineCap = currSeries.css.lineCap;
            if (currSeries.css.shadow) {
                ctx.shadowBlur = currSeries.css.shadow.blur;
                ctx.shadowColor = currSeries.css.shadow.shadowColor;
                ctx.shadowOffsetX = currSeries.css.shadow.shadowOffsetX ? currSeries.css.shadow.shadowOffsetX : 0;
                ctx.shadowOffsetY = currSeries.css.shadow.shadowOffsetY ? currSeries.css.shadow.shadowOffsetY : 0;
            }
            if (currSeries.css.lineJoin) {
                ctx.lineJoin = currSeries.css.lineJoin;
            }
            var path = new rmlibrary_path2d.default();
            if (!currSeries.smooth) {
                for (var i = 0; i < numPoints; i++) {
                    currX = padding.left + points[i].x * xGap + xAlign - xOffset;
                    currY = height - padding.bottom - points[i].y * yGap + yOffset - yBottomOffset;
                    if (i === 0) {
                        if (currSeries.fill) {
                            path.moveTo(currX, bottomOfTheGraph);
                            path.lineTo(currX, currY);
                        } else {
                            path.moveTo(currX, currY);
                        }
                    }
                    if (i !== numPoints - 1) {
                        // Prevents index out of range when drawing line
                        nextX = padding.left + points[i + 1].x * xGap + xAlign - xOffset;
                        nextY = height - padding.bottom - points[i + 1].y * yGap + yOffset - yBottomOffset;
                        if (!currSeries.curved) {
                            // Draw straight line connecting dots
                            path.lineTo(nextX, nextY);
                        } else {
                            // Draw curved line connecting dots
                            xMid = (currX + nextX) / 2;
                            yMid = (currY + nextY) / 2;
                            x1Control = (xMid + currX) / 2; // Control point for first half of curve
                            x2Control = (xMid + nextX) / 2; // Control point for second half of curve
                            path.quadraticCurveTo(x1Control, currY, xMid, yMid);
                            path.quadraticCurveTo(x2Control, nextY, nextX, nextY);
                        }
                    } else {
                        if (currSeries.fill) {
                            path.lineTo(currX, bottomOfTheGraph);
                            ctx.fillStyle =
                                currSeries.css.fillColour !== undefined ? currSeries.css.fillColour : currSeries.css.colour;
                            ctx.fill(path);
                        } else {
                            ctx.stroke(path);
                        }
                    }
                }
            } else {
                currX = padding.left + points[0].x * xGap + xAlign - xOffset;
                currY = height - padding.bottom - points[0].y * yGap + yOffset - yBottomOffset;
                if (currSeries.fill) {
                    path.moveTo(currX, bottomOfTheGraph);
                    path.lineTo(currX, currY);
                } else {
                    path.moveTo(currX, currY);
                }
                var xValues = points.map(function(point) {
                    return point.x;
                });
                var xValue = void 0,
                    yValue = void 0;
                var curvedLine = createInterpolant(points);
                for (var point = 0; point < points.length - 1; point++) {
                    for (var spline = 0; spline <= 16; spline++) {
                        var step = (xValues[point + 1] - xValues[point]) * (spline / 16) + xValues[point];
                        xValue = padding.left + step * xGap + xAlign - xOffset;
                        yValue = height - padding.bottom - curvedLine(step) * yGap + yOffset - yBottomOffset;
                        path.lineTo(xValue, yValue);
                    }
                }
                if (currSeries.fill) {
                    path.lineTo(padding.left + points[points.length - 1].x * xGap + xAlign - xOffset, bottomOfTheGraph);
                    ctx.fillStyle = currSeries.css.fillColour !== undefined ? currSeries.css.fillColour : currSeries.css.colour;
                    ctx.fill(path);
                } else {
                    ctx.stroke(path);
                }
            }
            ctx.canvas.pathList.push(path);
            ctx.restore();
        }

        function drawPoints(ctx, width, height, points, padding, currSeries, xTicks, yTicks, xRange, yRange, pixelRatio, hasBars, offset) {
            ctx.save();
            var numPoints = points.length;
            if (!numPoints) {
                return;
            }
            var pointCenter = currSeries.css.points.size / 2;
            var xInterval = hasBars ? (width - padding.left - padding.right) / xTicks : 0; // pixels between each x tick
            var yInterval = (height - padding.top - padding.bottom) / (yTicks - 1);
            var xGap = xRange ?
                (width - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                (width - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
            var xAlign = hasBars ? (width - padding.left - padding.right) / xTicks / 2 : 0; // Draws points according to x-axis alignment for bar graphs
            var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            var currX, currY; // used for drawing curves
            var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            var yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
            yInterval = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yTicks - 1);
            var yOffset = yRange ? yRange[0] * yGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            for (var i = 0; i < numPoints; i++) {
                currX = padding.left + points[i].x * xGap + xAlign - xOffset;
                currY = height - padding.bottom - points[i].y * yGap + yOffset - yBottomOffset;
                if (points[i].drawCallback) {
                    points[i].drawCallback(ctx, currX, currY, 0, 0);
                }
                // Draw points
                if (!currSeries.css.points.showPoints || currSeries.css.points.showPoints.indexOf(i) !== -1) {
                    if (currSeries.css.points.style == "circle") {
                        ctx.save();
                        ctx.beginPath();
                        ctx.arc(currX, currY, currSeries.css.points.size, 0, 2 * Math.PI);
                        ctx.fillStyle = currSeries.css.points.colour;
                        ctx.fill();
                        ctx.lineWidth = 2 * pixelRatio;
                        ctx.strokeStyle = "black";
                        ctx.stroke();
                        ctx.restore();
                        addCoordToPoint(points[i], pixelRatio, currX - currSeries.css.points.size, currY - currSeries.css.points.size, currSeries.css.points.size * 2, currSeries.css.points.size * 2, currX, currY);
                    } else {
                        ctx.fillRect(currX - pointCenter, currY - pointCenter, currSeries.css.points.size, currSeries.css.points.size);
                        addCoordToPoint(points[i], pixelRatio, currX - pointCenter, currY - pointCenter, currSeries.css.points.size, currSeries.css.points.size, currX, currY);
                    }
                }
            }
            ctx.restore();
        }
        /**
         * drawBars: Draws the current series of bars
         * @param {CanvasRenderingContext2D} ctx: Used to draw on canvas
         * @param {number} width: canvas width
         * @param {number} height: canvas height
         * @param {IBar} bars: current bars being drawn
         * @param {IPadding} padding: padding options
         * @param {number} numBarSets: number of series on the graph that are bars
         * @param {number[]} xRange: Range of x-axis values
         * @param {number[]} yRange: range of y-axis values
         * @param {number} xTicks: number of ticks along the x-axis
         * @param {number} currBar: current bar series being drawn on the graph (of numBarSets)
         */
        function drawBars(ctx, width, height, bars, padding, numBarSets, xRange, yRange, xTicks, yTicks, pixelRatio, currBar, offset) {
            ctx.save();
            var barWidth, barStart, barCenter;
            var numBars = bars.points.length; // number of bars in current data set
            var xInterval = (width - padding.left - padding.right) / xTicks; // pixels between each x tick
            var yInterval = (height - padding.top - padding.bottom) / (yTicks - 1); // pixels between each y tick
            var xGap = xRange ?
                (width - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                (width - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
            var xAlign = (width - padding.left - padding.right) / xTicks / 2;
            var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            var yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
            yInterval = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yTicks - 1);
            var yZeroVal = -yRange[0] < 0 ? 0 : -yRange[0]; // finds the starting value of the graph (where y = 0)
            if (bars.css.width <= 1) {
                if (!bars.css.justify || bars.css.justify === "none") {
                    barWidth = bars.css.width * xInterval;
                    barCenter = barWidth / 2;
                    barStart = barCenter;
                } else if (bars.css.justify === "space") {
                    barWidth = (bars.css.width * xInterval) / numBarSets;
                    var barMargin = (xInterval / numBarSets - barWidth) / 2;
                    barStart = (xInterval / numBarSets) * currBar + barMargin;
                    barCenter = xInterval / 2;
                } else if (bars.css.justify === "right") {
                    barWidth = (bars.css.width * xInterval) / numBarSets;
                    barStart = barWidth * currBar;
                    barCenter = xInterval / 2 - (xInterval - barWidth * numBarSets);
                } else if (bars.css.justify === "left") {
                    barWidth = (bars.css.width * xInterval) / numBarSets;
                    barStart = barWidth * currBar;
                    barCenter = xInterval / 2;
                } else {
                    barWidth = (bars.css.width * xInterval) / numBarSets;
                    barStart = barWidth * currBar;
                    barCenter = (barWidth / 2) * numBarSets;
                }
            } else {
                barWidth = bars.css.width * xInterval;
                barCenter = barWidth / 2;
                barStart = barCenter;
            }
            if (!bars.css.individualColours) {
                if (bars.css.fillColour) {
                    ctx.fillStyle = bars.css.fillColour;
                }
            }
            if (bars.css.outlineWidth) {
                ctx.strokeStyle = bars.css.outlineColour;
                ctx.lineWidth = bars.css.outlineWidth;
            }
            if (bars.css.shadow) {
                ctx.shadowBlur = bars.css.shadow.blur;
                ctx.shadowColor = bars.css.shadow.shadowColor;
                ctx.shadowOffsetX = bars.css.shadow.shadowOffsetX ? bars.css.shadow.shadowOffsetX : 0;
                ctx.shadowOffsetY = bars.css.shadow.shadowOffsetY ? bars.css.shadow.shadowOffsetY : 0;
            }
            for (var i = 0; i < numBars; i++) {
                var barStartX = padding.left + bars.points[i].x * xGap + xAlign - barCenter + barStart;
                var barStartY = height - padding.bottom - (bars.points[i].y + yZeroVal) * yGap - yBottomOffset;
                var barHeight = bars.points[i].y * yGap;
                if (bars.css.individualWidths && bars.css.individualWidths[i]) {
                    barWidth = bars.css.individualWidths[i] * xInterval;
                }
                if (bars.css.individualColours) {
                    if (bars.css.individualColours[i]) {
                        ctx.fillStyle = bars.css.individualColours[i];
                    } else if (bars.css.fillColour) {
                        ctx.fillStyle = bars.css.fillColour;
                    }
                }
                ctx.fillRect(barStartX, barStartY, barWidth, barHeight);
                if (bars.css.outlineWidth) {
                    ctx.strokeRect(barStartX - xOffset, barStartY, barWidth, barHeight);
                }
                addCoordToPoint(bars.points[i], pixelRatio, barStartX - xOffset, barStartY, barWidth, bars.points[i].y * yGap, barStartX, barStartY);
                if (bars.points[i].drawCallback) {
                    bars.points[i].drawCallback(ctx, barStartX - xOffset, barStartY, barWidth, bars.points[i].y * yGap);
                }
            }
            ctx.restore();
        }

        function fillPartsOutsideGraph(ctx, height, width, padding, fillOutsideY, fillOutsideX) {
            ctx.save();
            ctx.beginPath();
            ctx.fillStyle = "white";
            if (fillOutsideX) {
                ctx.moveTo(0, height - padding.bottom);
                ctx.fillRect(0, height - padding.bottom, width, padding.bottom);
                ctx.fill();
            }
            if (fillOutsideY) {
                ctx.moveTo(0, 0);
                ctx.fillRect(0, 0, padding.left, height);
                ctx.fill();
            }
            ctx.restore();
        }

        function createLinePath(ctx, width, height, points, padding, currSeries, xTicks, yTicks, xRange, yRange, pixelRatio, hasBars, offset) {
            ctx.save();
            var numPoints = points.length;
            if (!numPoints) {
                return;
            }
            var xInterval = hasBars ? (width - padding.left - padding.right) / xTicks : 0; // pixels between each x tick
            var yInterval = (height - padding.top - padding.bottom) / (yTicks - 1);
            var xGap = xRange ?
                (width - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                (width - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
            var xAlign = hasBars ? (width - padding.left - padding.right) / xTicks / 2 : 0; // Draws points according to x-axis alignment for bar graphs
            var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            var currX, currY, xMid, yMid, x1Control, x2Control, nextX, nextY; // used for drawing curves
            var bottomOfTheGraph = height - padding.bottom;
            var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
            var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
            var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
            var yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
            yInterval = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yTicks - 1);
            var yOffset = yRange ? yRange[0] * yGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
            ctx.fillStyle = "transparent";
            ctx.strokeStyle = "transparent";
            ctx.lineWidth = currSeries.css.width;
            var strokeWidth = currSeries.css.width + 7 * devicePixelRatio;
            if (currSeries.css.lineJoin) {
                ctx.lineJoin = currSeries.css.lineJoin;
            }
            if (currSeries.css.lineCap) {
                ctx.lineCap = currSeries.css.lineCap;
            }
            var path = new rmlibrary_path2d.default();
            if (!currSeries.smooth) {
                for (var i = 0; i < numPoints; i++) {
                    currX = padding.left + points[i].x * xGap + xAlign - xOffset;
                    currY = height - padding.bottom - points[i].y * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                    if (i === 0) {
                        path.moveTo(currX, currY);
                    }
                    if (i !== numPoints - 1) {
                        // Prevents index out of range when drawing line
                        nextX = padding.left + points[i + 1].x * xGap + xAlign - xOffset;
                        nextY = height - padding.bottom - points[i + 1].y * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                        if (!currSeries.curved) {
                            // Draw straight line connecting dots
                            path.lineTo(nextX, nextY);
                        } else {
                            // Draw curved line connecting dots
                            xMid = (currX + nextX) / 2;
                            yMid = (currY + nextY) / 2;
                            x1Control = (xMid + currX) / 2; // Control point for first half of curve
                            x2Control = (xMid + nextX) / 2; // Control point for second half of curve
                            path.quadraticCurveTo(x1Control, currY, xMid, yMid);
                            path.quadraticCurveTo(x2Control, nextY, nextX, nextY);
                        }
                    }
                }
                currX = padding.left + points[points.length - 1].x * xGap + xAlign - xOffset;
                currY =
                    height - padding.bottom - points[points.length - 1].y * yGap + yOffset - yBottomOffset + strokeWidth / 2;
                path.lineTo(currX, currY);
                for (var i = numPoints - 1; i >= 0; i--) {
                    currX = padding.left + points[points.length - 1].x * xGap + xAlign - xOffset;
                    currY =
                        height -
                        padding.bottom -
                        points[points.length - 1].y * yGap +
                        yOffset -
                        yBottomOffset +
                        strokeWidth / 2;
                    if (i === numPoints - 1) {
                        path.lineTo(currX, currY);
                    }
                    if (i !== 0) {
                        // Prevents index out of range when drawing line
                        nextX = padding.left + points[i - 1].x * xGap + xAlign - xOffset;
                        nextY = height - padding.bottom - points[i - 1].y * yGap + yOffset - yBottomOffset + strokeWidth / 2;
                        if (!currSeries.curved) {
                            // Draw straight line connecting dots
                            path.lineTo(nextX, nextY);
                        } else {
                            // Draw curved line connecting dots
                            xMid = (currX + nextX) / 2;
                            yMid = (currY + nextY) / 2;
                            x1Control = (xMid + currX) / 2; // Control point for first half of curve
                            x2Control = (xMid + nextX) / 2; // Control point for second half of curve
                            path.quadraticCurveTo(x1Control, currY, xMid, yMid);
                            path.quadraticCurveTo(x2Control, nextY, nextX, nextY);
                        }
                    }
                }
                var lastX = padding.left + points[0].x * xGap + xAlign - xOffset;
                var lastY = height - padding.bottom - points[0].y * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                path.lineTo(lastX, lastY);
            } else {
                currX = padding.left + points[0].x * xGap + xAlign - xOffset;
                currY = height - padding.bottom - points[0].y * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                path.moveTo(currX, currY);
                var xValues = points.map(function(point) {
                    return point.x;
                });
                var xValue = void 0,
                    yValue = void 0;
                var curvedLine = createInterpolant(points);
                for (var point = 0; point < points.length - 1; point++) {
                    for (var spline = 0; spline <= 16; spline++) {
                        var step = (xValues[point + 1] - xValues[point]) * (spline / 16) + xValues[point];
                        xValue = padding.left + step * xGap + xAlign - xOffset;
                        yValue = height - padding.bottom - curvedLine(step) * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                        path.lineTo(xValue, yValue);
                    }
                }
                for (var point = points.length - 1; point > 0; point--) {
                    for (var spline = 0; spline <= 16; spline++) {
                        var step = (xValues[point + 1] - xValues[point]) * (spline / 16) + xValues[point];
                        xValue = padding.left + step * xGap + xAlign - xOffset;
                        yValue = height - padding.bottom - curvedLine(step) * yGap + yOffset - yBottomOffset + strokeWidth / 2;
                        path.lineTo(xValue, yValue);
                    }
                }
                var lastX = padding.left + points[0].x * xGap + xAlign - xOffset;
                var lastY = height - padding.bottom - points[0].y * yGap + yOffset - yBottomOffset - strokeWidth / 2;
                path.lineTo(lastX, lastY);
            }
            ctx.fill(path);
            ctx.canvas.iePathList.push(path);
            ctx.restore();
        }
        /**
         * drawGraph: Main function that's called everytime the graph is updated
         * @param {IGraphOptions} options: options for the graph
         * @param {ICss} css: CSS/style settings for the graph
         * @param {Array<ILine | IBar>} lines: array of lines and/or bars for the graph
         */
        function drawGraph(canvas, options, css, dataSet, accessibilityTableDiv, finalDrawCallback) {
            var ctx = canvas.getContext("2d");
            var width = canvas.width;
            var height = canvas.height;
            ctx.fillStyle = css.canvasCss.colour || "transparent";
            ctx.fillRect(0, 0, width, height);
            var totalSetsToDraw = dataSet.length;
            var barSetsToDraw = dataSet.filter(function(data) {
                return isBar(data);
            }).length;
            var currBar = 0;
            var hasBars = barSetsToDraw > 0 ? true : false;
            var doAccessibilityTable = typeof options.accessibilityTable === "boolean" ? options.accessibilityTable : true;
            var offset = {};
            canvas.pathList = [];
            if (isIEorOldEdge()) {
                canvas.iePathList = [];
            }
            if (options.axisOptions.yAxis.offset) {
                offset.y = options.axisOptions.yAxis.offset;
            }
            if (options.axisOptions.xAxis.offset) {
                offset.x = options.axisOptions.xAxis.offset;
            }
            if (!options.pixelRatio) {
                options.pixelRatio = 1;
            }
            if (css.canvasCss.colour) {
                ctx.fillStyle = css.canvasCss.colour || "white";
                ctx.fillRect(0, 0, width, height);
            }
            if (css.canvasCss.border) {
                ctx.strokeStyle = css.canvasCss.border.colour;
                ctx.lineWidth = css.canvasCss.border.width;
                ctx.strokeRect(0, 0, width, height);
            }
            drawGrid(ctx, width, height, css.axisCss, css.canvasCss.padding, options.axisOptions, hasBars, offset);
            var shouldDrawXAxis = options.axisOptions.xAxis.drawAxisLine;
            if (typeof shouldDrawXAxis !== "boolean") {
                shouldDrawXAxis = true;
            }
            var shouldDrawYAxis = options.axisOptions.yAxis.drawAxisLine;
            if (typeof shouldDrawYAxis !== "boolean") {
                shouldDrawYAxis = true;
            }
            if (options.axisOptions.xAxis.drawAxisLine || shouldDrawXAxis) {
                drawXAxis(ctx, width, height, css.axisCss, css.canvasCss.padding);
            }
            if (options.axisOptions.yAxis.drawAxisLine || shouldDrawYAxis) {
                drawYAxis(ctx, width, height, css.axisCss, css.canvasCss.padding);
            }
            for (var i = 0; i < totalSetsToDraw; i++) {
                var series_1 = dataSet[i];
                if (isLine(series_1)) {
                    drawLine(ctx, width, height, series_1.points, css.canvasCss.padding, series_1, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                } else if (isDashedLine(series_1)) {
                    // Calculating the relative x and y values in the graph
                    var xTicks = options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks;
                    var yTicks = options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks;
                    var xRange = options.axisOptions.xAxis.range;
                    var yRange = options.axisOptions.yAxis.range;
                    var padding = css.canvasCss.padding;
                    var xInterval = hasBars ? (width - padding.left - padding.right) / xTicks : 0; // pixels between each x tick
                    var yInterval = (height - padding.top - padding.bottom) / (yTicks - 1); // pixels between each y tick
                    var xGap = xRange ?
                        (width - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                        (width - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
                    var yGap = (height - padding.top - padding.bottom) / (yRange[1] - yRange[0]); // Pixels between each x tick
                    var xAlign = hasBars ? (width - padding.left - padding.right) / xTicks / 2 : 0; // Draws points according to x-axis alignment for bar graphs
                    var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
                    var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
                    var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
                    var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
                    yGap = (height - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
                    var yOffset = yRange ? yRange[0] * yGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
                    var currX = Math.round(padding.left + series_1.points[0].x * xGap + xAlign - xOffset);
                    var currY = Math.round(height - padding.bottom - series_1.points[0].y * yGap + yOffset - yBottomOffset);
                    drawDashedLine(ctx, width, height, css.canvasCss.padding, currX, currY, series_1.points[0], series_1.css.colour, series_1.css.width, series_1.css.shadow, series_1.dashLength, series_1.dashSpaceLength, series_1.isHorizontal, options.pixelRatio, series_1.enableLineHover);
                    if (series_1.points[0].drawCallback) {
                        series_1.points[0].drawCallback(ctx, currX, currY, 0, 0);
                    }
                } else {
                    drawBars(ctx, width, height, series_1, css.canvasCss.padding, barSetsToDraw, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.pixelRatio, currBar, offset);
                }
                if (!isLine(series_1)) {
                    currBar++;
                }
            }
            if (css.axisCss.noGraphOutsideAxis) {
                var shouldFillOutsideX = css.axisCss.noGraphOutsideAxis.y ? css.axisCss.noGraphOutsideAxis.x : false;
                var shouldFillOutsideY = css.axisCss.noGraphOutsideAxis.y ? css.axisCss.noGraphOutsideAxis.y : false;
                fillPartsOutsideGraph(ctx, height, width, css.canvasCss.padding, shouldFillOutsideY, shouldFillOutsideX);
                if (shouldFillOutsideY && shouldDrawYAxis) {
                    drawYAxis(ctx, width, height, css.axisCss, css.canvasCss.padding);
                }
                if (shouldFillOutsideX && shouldDrawXAxis) {
                    drawXAxis(ctx, width, height, css.axisCss, css.canvasCss.padding);
                }
            }
            for (var i = 0; i < totalSetsToDraw; i++) {
                var series_2 = dataSet[i];
                if (isLine(series_2)) {
                    drawPoints(ctx, width, height, series_2.points, css.canvasCss.padding, series_2, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                    if (isIEorOldEdge()) {
                        createLinePath(ctx, width, height, series_2.points, css.canvasCss.padding, series_2, options.axisOptions.xAxis.clusterNames ?
                            options.axisOptions.xAxis.clusterNames.length :
                            options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                            options.axisOptions.yAxis.clusterNames.length :
                            options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                    }
                }
            }
            drawAxesTicks(ctx, width, height, css.axisCss, css.canvasCss.padding, options.axisOptions, hasBars, offset);
            drawTitles(ctx, width, height, css.canvasCss.padding, css.titleCss, css.axisCss, options.title, options.axisOptions.xAxis.name, options.axisOptions.yAxis.name);
            setUpEventListeners(canvas, options.events, dataSet, options.pixelRatio);
            if (!accessibilityTableDiv && doAccessibilityTable) {
                accessibilityTableDiv = document.createElement("DIV");
                accessibilityTableDiv.setAttribute("id", "accessibility-table");
                document.body.appendChild(accessibilityTableDiv);
            }
            var dataSetWithoutDashedLines = dataSet.filter(function(set) {
                return !isDashedLine(set);
            });
            if (finalDrawCallback) {
                finalDrawCallback(ctx);
            }
            if (doAccessibilityTable) {
                createAccessibilityTable(options, css, dataSetWithoutDashedLines, accessibilityTableDiv);
            }
        }
        // # sourceMappingURL=data:application/json;charset=utf-8;base64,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QUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLDZFQUE2RTtZQUU1SCxJQUFNLFVBQVUsR0FBRyxTQUFTLEdBQUcsQ0FBQyxDQUFDLENBQUMsMERBQTBEO1lBQzVGLElBQU0sYUFBYSxHQUFHLE1BQU0sSUFBSSxNQUFNLENBQUMsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsS0FBSyxNQUFNLElBQUksTUFBTSxDQUFDLENBQUMsS0FBSyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDNUcsSUFBTSxVQUFVLEdBQUcsTUFBTSxJQUFJLE1BQU0sQ0FBQyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxLQUFLLE1BQU0sSUFBSSxNQUFNLENBQUMsQ0FBQyxLQUFLLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUV0RyxJQUFJLEdBQUcsQ0FBQyxNQUFNLEdBQUcsT0FBTyxDQUFDLEdBQUcsR0FBRyxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUMsYUFBYSxHQUFHLFVBQVUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEdBQUcsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDeEcsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyw2RUFBNkU7WUFFNUgsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxPQUFPLENBQUMsSUFBSSxHQUFHLFFBQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksR0FBRyxNQUFNLEdBQUcsT0FBTyxDQUFDLENBQUM7WUFDdEYsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsT0FBTyxDQUFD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LEVBQUUsT0FBTyxFQUFFLE9BQU8sQ0FBQyxVQUFVLENBQUMsQ0FBQztJQUN6RSxJQUFJLENBQUMscUJBQXFCLElBQUksb0JBQW9CLEVBQUU7UUFDaEQscUJBQXFCLEdBQUcsUUFBUSxDQUFDLGFBQWEsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN0RCxxQkFBcUIsQ0FBQyxZQUFZLENBQUMsSUFBSSxFQUFFLHFCQUFxQixDQUFDLENBQUM7UUFDaEUsUUFBUSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMscUJBQXFCLENBQUMsQ0FBQztLQUNwRDtJQUVELElBQU0seUJBQXlCLEdBQUcsT0FBTyxDQUFDLE1BQU0sQ0FBQyxVQUFVLEdBQUc7UUFDMUQsT0FBTyxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQztJQUM5QixDQUFDLENBQUMsQ0FBQztJQUVILElBQUksaUJBQWlCLEVBQUU7UUFDbkIsaUJBQWlCLENBQUMsR0FBRyxDQUFDLENBQUM7S0FDMUI7SUFFRCxJQUFJLG9CQUFvQjtRQUFFLHdCQUF3QixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUseUJBQXlCLEVBQUUscUJBQXFCLENBQUMsQ0FBQztBQUN2SCxDQUFDIiwiZmlsZSI6InNyYy9ncmFwaC5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIGVzbGludC1kaXNhYmxlIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnkgKi9cbi8qIGVzbGludC1kaXNhYmxlIEB0eXBlc2NyaXB0LWVzbGludC9uby11bnVzZWQtdmFycyAqL1xuaW1wb3J0IFBhdGgyRCBmcm9tIFwiQHJtbGlicmFyeS9wYXRoMmRcIjtcbmltcG9ydCB7IGRyYXcgfSBmcm9tIFwiLi9hbmltYXRpb25cIjtcbmltcG9ydCB7IHNlcmllcyB9IGZyb20gXCJAcm1saWJyYXJ5L3R3ZWVuL3NyY1wiO1xuXG50eXBlIFBvaW50RHJhd0NhbGxiYWNrID0gKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB4OiBudW1iZXIsIHk6IG51bWJlciwgd2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpID0+IHZvaWQ7XG5leHBvcnQgY2xhc3MgUG9pbnQge1xuICAgIHB1YmxpYyB4OiBudW1iZXI7XG4gICAgcHVibGljIHk6IG51bWJlcjtcbiAgICBwdWJsaWMgY29vcmRzOiB7XG4gICAgICAgIHgxOiBudW1iZXI7XG4gICAgICAgIHgyOiBudW1iZXI7XG4gICAgICAgIHkxOiBudW1iZXI7XG4gICAgICAgIHkyOiBudW1iZXI7XG4gICAgICAgIHhWYWxPbkdyYXBoOiBudW1iZXI7XG4gICAgICAgIHlWYWxPbkdyYXBoOiBudW1iZXI7XG4gICAgfTtcblxuICAgIHB1YmxpYyBkcmF3Q2FsbGJhY2s/OiBQb2ludERyYXdDYWxsYmFjaztcblxuICAgIHB1YmxpYyBjb25zdHJ1Y3Rvcih4OiBudW1iZXIsIHk6IG51bWJlciwgZHJhd0NhbGxiYWNrPzogUG9pbnREcmF3Q2FsbGJhY2spIHtcbiAgICAgICAgdGhpcy54ID0geDtcbiAgICAgICAgdGhpcy55ID0geTtcbiAgICAgICAgdGhpcy5jb29yZHMgPSB7XG4gICAgICAgICAgICB4MTogMCxcbiAgICAgICAgICAgIHgyOiAwLFxuICAgICAgICAgICAgeTE6IDAsXG4gICAgICAgICAgICB5MjogMCxcbiAgICAgICAgICAgIHhWYWxPbkdyYXBoOiAwLFxuICAgICAgICAgICAgeVZhbE9uR3JhcGg6IDAsXG4gICAgICAgIH07XG4gICAgICAgIGlmIChkcmF3Q2FsbGJhY2sgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5kcmF3Q2FsbGJhY2sgPSBkcmF3Q2FsbGJhY2s7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSUxpbmUge1xuICAgIHBvaW50czogUG9pbnRbXTtcbiAgICBuYW1lOiBzdHJpbmc7XG4gICAgY3VydmVkPzogYm9vbGVhbjtcbiAgICBzbW9vdGg/OiBib29sZWFuO1xuICAgIGZpbGw/OiBib29sZWFuO1xuICAgIGNzczoge1xuICAgICAgICB3aWR0aDogbnVtYmVyO1xuICAgICAgICBjb2xvdXI/OiBzdHJpbmc7XG4gICAgICAgIGZpbGxDb2xvdXI/OiBzdHJpbmc7XG4gICAgICAgIGxpbmVDYXA/OiBcImJ1dHRcIiB8IFwicm91bmRcIiB8IFwic3F1YXJlXCI7XG4gICAgICAgIGxpbmVKb2luPzogXCJiZXZlbFwiIHwgXCJyb3VuZFwiIHwgXCJtaXRlclwiO1xuICAgICAgICBzaGFkb3c/OiB7XG4gICAgICAgICAgICBibHVyOiBudW1iZXI7XG4gICAgICAgICAgICBzaGFkb3dDb2xvcjogc3RyaW5nO1xuICAgICAgICAgICAgc2hhZG93T2Zmc2V0WD86IG51bWJlcjtcbiAgICAgICAgICAgIHNoYWRvd09mZnNldFk/OiBudW1iZXI7XG4gICAgICAgIH07XG5cbiAgICAgICAgcG9pbnRzOiB7XG4gICAgICAgICAgICBzaG93UG9pbnRzPzogbnVtYmVyW107XG4gICAgICAgICAgICBzdHlsZT86IHN0cmluZztcbiAgICAgICAgICAgIGNvbG91cj86IHN0cmluZztcbiAgICAgICAgICAgIHNpemU6IG51bWJlcjtcbiAgICAgICAgfTtcbiAgICB9O1xuICAgIGVuYWJsZUxpbmVIb3Zlcj86IGJvb2xlYW47XG4gICAgZW5hYmxlSG92ZXJPbkFsbFBvaW50cz86IGJvb2xlYW47XG4gICAgdHlwZTogc3RyaW5nO1xuICAgIGFuaW1hdGU/OiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElEYXNoZWRMaW5lIHtcbiAgICBwb2ludHM6IFBvaW50W107XG4gICAgbmFtZTogc3RyaW5nO1xuICAgIGNzczoge1xuICAgICAgICBjb2xvdXI6IHN0cmluZztcbiAgICAgICAgd2lkdGg6IG51bWJlcjtcbiAgICAgICAgc2hhZG93Pzoge1xuICAgICAgICAgICAgYmx1cjogbnVtYmVyO1xuICAgICAgICAgICAgc2hhZG93Q29sb3I6IHN0cmluZztcbiAgICAgICAgICAgIHNoYWRvd09mZnNldFg/OiBudW1iZXI7XG4gICAgICAgICAgICBzaGFkb3dPZmZzZXRZPzogbnVtYmVyO1xuICAgICAgICB9O1xuICAgIH07XG4gICAgdHlwZTogc3RyaW5nO1xuICAgIGlzSG9yaXpvbnRhbDogYm9vbGVhbjsgLy8gQnkgZGVmYXVsdCB2ZXJ0aWNhbFxuICAgIGRhc2hMZW5ndGg6IG51bWJlcjtcbiAgICBkYXNoU3BhY2VMZW5ndGg6IG51bWJlcjtcbiAgICBlbmFibGVMaW5lSG92ZXI/OiBib29sZWFuO1xuICAgIGFuaW1hdGU/OiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElCYXIge1xuICAgIHBvaW50czogUG9pbnRbXTtcbiAgICBuYW1lOiBzdHJpbmc7XG4gICAgY3NzOiB7XG4gICAgICAgIHdpZHRoOiBudW1iZXI7XG4gICAgICAgIGluZGl2aWR1YWxXaWR0aHM/OiBudW1iZXJbXTtcbiAgICAgICAgaW5kaXZpZHVhbENvbG91cnM/OiBzdHJpbmdbXTtcbiAgICAgICAgZmlsbENvbG91cj86IHN0cmluZztcbiAgICAgICAgb3V0bGluZVdpZHRoPzogbnVtYmVyO1xuICAgICAgICBvdXRsaW5lQ29sb3VyPzogc3RyaW5nO1xuICAgICAgICBqdXN0aWZ5PzogXCJub25lXCIgfCBcImNlbnRlclwiIHwgXCJsZWZ0XCIgfCBcInJpZ2h0XCIgfCBcInNwYWNlXCI7XG4gICAgICAgIHNoYWRvdz86IHtcbiAgICAgICAgICAgIGJsdXI6IG51bWJlcjtcbiAgICAgICAgICAgIHNoYWRvd0NvbG9yOiBzdHJpbmc7XG4gICAgICAgICAgICBzaGFkb3dPZmZzZXRYPzogbnVtYmVyO1xuICAgICAgICAgICAgc2hhZG93T2Zmc2V0WT86IG51bWJlcjtcbiAgICAgICAgfTtcbiAgICB9O1xuICAgIHR5cGU6IHN0cmluZztcbiAgICBhbmltYXRlPzogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJQXhpc09wdGlvbnMge1xuICAgIHhBeGlzOiB7XG4gICAgICAgIG5hbWU/OiBzdHJpbmc7XG4gICAgICAgIGRyYXdHcmlkTGluZXM6IGJvb2xlYW47XG4gICAgICAgIGRyYXdBeGlzTGluZT86IGJvb2xlYW47XG4gICAgICAgIHJhbmdlPzogbnVtYmVyW107IC8vIFttaW4sIG1heF1cbiAgICAgICAgdGlja3M/OiBudW1iZXI7XG4gICAgICAgIGNsdXN0ZXJOYW1lcz86IHN0cmluZ1tdOyAvLyBJZiBjbHVzdGVyTmFtZXMgYXJlIGdpdmVuLCB0aGlzIG92ZXJyaWRlcyByYW5nZSBhbmQgdGlja3NcbiAgICAgICAgaW5jbHVkZVRpY2tzPzogbnVtYmVyW107XG4gICAgICAgIHJlbW92ZVRpY2tzPzogbnVtYmVyW107XG4gICAgICAgIGdyaWRTdHlsZT86IHN0cmluZztcbiAgICAgICAgaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrPzogYm9vbGVhbjtcbiAgICAgICAgcmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2s/OiBib29sZWFuO1xuICAgICAgICBkcmF3VGlja3M/OiAoY2FudmFzQ29udGV4dDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB4OiBudW1iZXIsIHk6IG51bWJlcikgPT4gdm9pZDtcbiAgICAgICAgb2Zmc2V0PzogXCJsZWZ0XCIgfCBcInJpZ2h0XCIgfCBcImJvdGhcIjtcbiAgICB9O1xuICAgIHlBeGlzOiB7XG4gICAgICAgIG5hbWU/OiBzdHJpbmc7XG4gICAgICAgIGRyYXdHcmlkTGluZXM6IGJvb2xlYW47XG4gICAgICAgIGRyYXdBeGlzTGluZT86IGJvb2xlYW47XG4gICAgICAgIHJhbmdlPzogbnVtYmVyW107XG4gICAgICAgIHRpY2tzPzogbnVtYmVyO1xuICAgICAgICBjbHVzdGVyTmFtZXM/OiBzdHJpbmdbXTtcbiAgICAgICAgaW5jbHVkZVRpY2tzPzogbnVtYmVyW107XG4gICAgICAgIHJlbW92ZVRpY2tzPzogbnVtYmVyW107XG4gICAgICAgIGdyaWRTdHlsZT86IHN0cmluZztcbiAgICAgICAgaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrPzogYm9vbGVhbjtcbiAgICAgICAgcmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2s/OiBib29sZWFuO1xuICAgICAgICBkcmF3VGlja3M/OiAoY2FudmFzQ29udGV4dDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB4OiBudW1iZXIsIHk6IG51bWJlcikgPT4gdm9pZDtcbiAgICAgICAgb2Zmc2V0PzogXCJib3R0b21cIiB8IFwidG9wXCIgfCBcImJvdGhcIjtcbiAgICB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEF4aXNPZmZzZXQge1xuICAgIHk/OiBcImJvdGhcIiB8IFwidG9wXCIgfCBcImJvdHRvbVwiO1xuICAgIHg/OiBcImJvdGhcIiB8IFwibGVmdFwiIHwgXCJyaWdodFwiO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElFdmVudHMge1xuICAgIGhvdmVyT24/OiAoXG4gICAgICAgIGRhdGFOYW1lOiBzdHJpbmcsXG4gICAgICAgIHg6IG51bWJlcixcbiAgICAgICAgeTogbnVtYmVyLFxuICAgICAgICB4UG9zOiBudW1iZXIsXG4gICAgICAgIHlQb3M6IG51bWJlcixcbiAgICAgICAgeFZhbE9uR3JhcGg/OiBudW1iZXIsXG4gICAgICAgIHlWYWxPbkdyYXBoPzogbnVtYmVyLFxuICAgICAgICBpc0luTGluZT86IGJvb2xlYW4sXG4gICAgKSA9PiB2b2lkO1xuICAgIGhvdmVyT2ZmPzogKHhQb3M/OiBudW1iZXIsIHlQb3M/OiBudW1iZXIpID0+IHZvaWQ7XG4gICAgY2xpY2tPbj86IChcbiAgICAgICAgZGF0YU5hbWU6IHN0cmluZyxcbiAgICAgICAgeDogbnVtYmVyLFxuICAgICAgICB5OiBudW1iZXIsXG4gICAgICAgIHhQb3M6IG51bWJlcixcbiAgICAgICAgeVBvczogbnVtYmVyLFxuICAgICAgICB4VmFsT25HcmFwaD86IG51bWJlcixcbiAgICAgICAgeVZhbE9uR3JhcGg/OiBudW1iZXIsXG4gICAgICAgIGlzSW5MaW5lPzogYm9vbGVhbixcbiAgICApID0+IHZvaWQ7XG4gICAgY2xpY2tPZmY/OiAoeFBvcz86IG51bWJlciwgeVBvcz86IG51bWJlcikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJR3JhcGhPcHRpb25zIHtcbiAgICB0aXRsZT86IHN0cmluZztcbiAgICBhdXRvUmVzaXplOiBib29sZWFuO1xuICAgIGF4aXNPcHRpb25zOiBJQXhpc09wdGlvbnM7XG4gICAgcGl4ZWxSYXRpbz86IG51bWJlcjtcbiAgICBldmVudHM/OiBJRXZlbnRzO1xuICAgIGFjY2Vzc2liaWxpdHlUYWJsZT86IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSVRleHRTdHlsZXMge1xuICAgIGZvbnQ6IHN0cmluZztcbiAgICB3ZWlnaHQ6IG51bWJlciB8IHN0cmluZztcbiAgICBzaXplOiBudW1iZXIgfCBzdHJpbmc7XG4gICAgY29sb3VyOiBzdHJpbmc7XG4gICAgcm90YXRlWUxhYmVsPzogYm9vbGVhbjtcbiAgICB4TGFiZWxUZXh0QWxpZ246IHN0cmluZztcbiAgICB4TGFiZWxUZXh0VmVydGljYWxBbGlnbjogc3RyaW5nO1xuICAgIHlMYWJlbFRleHRBbGlnbjogc3RyaW5nO1xuICAgIHlMYWJlbFRleHRIb3Jpem9udGFsQWxpZ246IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJTnVtYmVyU3R5bGVzIHtcbiAgICB4RHJhdz86IChjYW52YXNDb250ZXh0OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGluZGV4PzogbnVtYmVyKSA9PiB2b2lkO1xuICAgIHlEcmF3PzogKGNhbnZhc0NvbnRleHQ6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgaW5kZXg/OiBudW1iZXIpID0+IHZvaWQ7XG4gICAgeEZvcm1hdD86IChjdXJyTnVtOiBudW1iZXIpID0+IHN0cmluZztcbiAgICB4Rm9ybWF0Rm9yQWNjVGFibGU/OiAoY3Vyck51bTogbnVtYmVyKSA9PiBzdHJpbmc7IC8vIEluIGNhc2VzIHdlIHdhbnQgdGFibGUgcm93IGhlYWRlcnMgdG8gYmUgZm9ybWF0dGVkIGluIGEgc3BlY2lmaWMgbWF0dGVyXG4gICAgeUZvcm1hdD86IChjdXJyTnVtOiBudW1iZXIpID0+IHN0cmluZztcbiAgICBvZmZzZXRWYWx1ZXNGb3JBY2NUYWJsZT86IChjdXJyTnVtOiBudW1iZXIpID0+IG51bWJlcjtcbiAgICBmb3JtYXRZVmFsdWVzRm9yQWNjVGFibGU/OiAoY3Vyck51bTogbnVtYmVyKSA9PiBzdHJpbmc7XG4gICAgZm9udDogc3RyaW5nO1xuICAgIHhBeGlzRm9udD86IHN0cmluZzsgLy8gaWYgYWRkaW5nIHhBeGlzIGZvbnQgaXQgd2lsbCBvdmVycmlkZSBmb250IHByb3BlcnR5XG4gICAgeUF4aXNGb250Pzogc3RyaW5nOyAvLyBpZiBhZGRpbmcgeUF4aXMgZm9udCBpdCB3aWxsIG92ZXJyaWRlIGZvbnQgcHJvcGVydHlcblxuICAgIHhBeGlzV2VpZ2h0PzogbnVtYmVyIHwgc3RyaW5nO1xuICAgIHlBeGlzV2VpZ2h0PzogbnVtYmVyIHwgc3RyaW5nO1xuICAgIHNpemU6IG51bWJlciB8IHN0cmluZztcbiAgICBwYWRkaW5nPzoge1xuICAgICAgICB4QXhpczogbnVtYmVyO1xuICAgICAgICB5QXhpczogbnVtYmVyO1xuICAgIH07XG4gICAgY29sb3VyPzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElBeGlzQ3NzIHtcbiAgICBheGlzTGluZVdpZHRoPzogbnVtYmVyO1xuICAgIGF4aXNMaW5lQ29sb3VyPzogc3RyaW5nO1xuICAgIGdyaWRMaW5lV2lkdGg/OiBudW1iZXI7XG4gICAgZ3JpZExpbmVDb2xvdXI/OiBzdHJpbmc7XG4gICAgdGl0bGU/OiBJVGV4dFN0eWxlcztcbiAgICBudW1iZXJzOiBJTnVtYmVyU3R5bGVzO1xuICAgIG5vR3JhcGhPdXRzaWRlQXhpcz86IHtcbiAgICAgICAgeD86IGJvb2xlYW47XG4gICAgICAgIHk/OiBib29sZWFuO1xuICAgIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSVBhZGRpbmcge1xuICAgIGxlZnQ6IG51bWJlcjtcbiAgICByaWdodDogbnVtYmVyO1xuICAgIHRvcDogbnVtYmVyO1xuICAgIGJvdHRvbTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElDYW52YXNDc3Mge1xuICAgIGJvcmRlcj86IHtcbiAgICAgICAgY29sb3VyOiBzdHJpbmc7XG4gICAgICAgIHdpZHRoOiBudW1iZXI7XG4gICAgfTtcbiAgICBwYWRkaW5nOiBJUGFkZGluZztcbiAgICBjb2xvdXI/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSVRpdGxlQ3NzIHtcbiAgICBmb250OiBzdHJpbmc7XG4gICAgd2VpZ2h0OiBudW1iZXIgfCBzdHJpbmc7XG4gICAgc2l6ZTogbnVtYmVyIHwgc3RyaW5nO1xuICAgIGNvbG91cjogc3RyaW5nO1xuICAgIHRleHRBbGlnbjogc3RyaW5nO1xuICAgIHhQb3M/OiBudW1iZXI7IC8vIE1hbnVhbGx5IHNldHRpbmcgdGhlIHRpdGxlJ3MgeCBhbmQgeSBwb3NpdGlvbiB3aWxsIG92ZXJyaWRlIHRleHRBbGlnblxuICAgIHlQb3M/OiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSUNzcyB7XG4gICAgdGl0bGVDc3M6IElUaXRsZUNzcztcbiAgICBjYW52YXNDc3M6IElDYW52YXNDc3M7XG4gICAgYXhpc0NzczogSUF4aXNDc3M7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ3VzdG9tSFRNTENhbnZhc0VsZW1lbnQgZXh0ZW5kcyBIVE1MQ2FudmFzRWxlbWVudCB7XG4gICAgZ3JhcGhFdmVudHM/OiB7XG4gICAgICAgIG1vdXNlZG93bkV2ZW50PzogKGU6IE1vdXNlRXZlbnQpID0+IHZvaWQ7XG4gICAgICAgIG1vdXNlbGVhdmVFdmVudD86IChlOiBNb3VzZUV2ZW50KSA9PiB2b2lkO1xuICAgICAgICBtb3VzZW1vdmVFdmVudD86IChlOiBNb3VzZUV2ZW50KSA9PiB2b2lkO1xuICAgIH07XG4gICAgcGF0aExpc3Q/OiBQYXRoMkRbXTtcbiAgICBpZVBhdGhMaXN0PzogUGF0aDJEW107XG59XG5cbi8qKlxuICogaXNMaW5lOiBDaGVja3Mgd2hldGhlciB0aGUgcGFzc2VkIG9iamVjdCBpbXBsZW1lbnRzIElMaW5lXG4gKiBAcGFyYW0ge0lMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lfSBvYmo6IG9iamVjdCBiZWluZyBjaGVja2VkXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc0xpbmUob2JqOiBJTGluZSB8IElCYXIgfCBJRGFzaGVkTGluZSk6IG9iaiBpcyBJTGluZSB7XG4gICAgcmV0dXJuIG9iai50eXBlID09PSBcImxpbmVcIjtcbn1cblxuLyoqXG4gKiBpc0JhcjogQ2hlY2tzIHdoZXRoZXIgdGhlIHBhc3NlZCBvYmplY3QgaW1wbGVtZW50cyBJQmFyXG4gKiBAcGFyYW0ge0lMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lfSBvYmo6IG9iamVjdCBiZWluZyBjaGVja2VkXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc0JhcihvYmo6IElMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lKTogb2JqIGlzIElCYXIge1xuICAgIHJldHVybiBvYmoudHlwZSA9PT0gXCJiYXJcIjtcbn1cblxuLyoqXG4gKiBpc0Rhc2hlZExpbmU6IENoZWNrcyB3aGV0aGVyIHRoZSBwYXNzZWQgb2JqZWN0IGltcGxlbWVudHMgSURhc2hlZExpbmVcbiAqIEBwYXJhbSB7SUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmV9IG9iajogb2JqZWN0IGJlaW5nIGNoZWNrZWRcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzRGFzaGVkTGluZShvYmo6IElMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lKTogb2JqIGlzIElEYXNoZWRMaW5lIHtcbiAgICByZXR1cm4gb2JqLnR5cGUgPT09IFwiZGFzaGVkTGluZVwiO1xufVxuXG4vKipcbiAqIGlzTnVtYmVyOiBDaGVja3Mgd2hldGhlciB0aGUgcGFzc2VkIG9iamVjdCBpcyBhIE51bWJlclxuICogQHBhcmFtIHtudW1iZXIgfCBzdHJpbmd9IG9iajogb2JqZWN0IGJlaW5nIGNoZWNrZWRcbiAqL1xuZnVuY3Rpb24gaXNOdW1iZXIob2JqOiBudW1iZXIgfCBzdHJpbmcpOiBvYmogaXMgbnVtYmVyIHtcbiAgICByZXR1cm4gIWlzTmFOKE51bWJlcihvYmopKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzSUVvck9sZEVkZ2UoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdXNlckFnZW50ID0gbmF2aWdhdG9yLnVzZXJBZ2VudDtcbiAgICBpZiAodXNlckFnZW50LmluZGV4T2YoXCJFZGdlXCIpKSB7XG4gICAgICAgIGNvbnN0IGVkZ2VWZXJzaW9uID0gTnVtYmVyKHVzZXJBZ2VudC5zbGljZSh1c2VyQWdlbnQuaW5kZXhPZihcIkVkZ2VcIikgKyA1KSk7XG4gICAgICAgIGlmIChlZGdlVmVyc2lvbiA8IDc5KSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdXNlckFnZW50LmluZGV4T2YoXCJUcmlkZW50XCIpICE9PSAtMTtcbn1cblxuLyoqXG4gKiBjcmVhdGVBY2Nlc3NpYmlsaXR5VGFibGU6IENyZWF0ZXMgYSB0YWJsZSByZXByZXNlbnRpbmcgZWFjaCBkYXRhIHBvaW50IG9uIHRoZSBncmFwaCBmb3Igc2NyZWVuIHJlYWRlcnNcbiAqIEBwYXJhbSB7SUdyYXBoT3B0aW9uc30gb3B0aW9uczogb3B0aW9ucyBmb3IgdGhlIGdyYXBoXG4gKiBAcGFyYW0geyhJTGluZSB8IElCYXIgfCBJRGFzaGVkTGluZSlbXX0gZGF0YVNldDogQXJyYXkgY29udGFpbmluZyBlYWNoIHNlcmllcyBvZiBlaXRoZXIgbGluZXMsIGRhc2hlZCBsaW5lcywgb3IgYmFyc1xuICogQHBhcmFtIHtIVE1MRWxlbWVudH0gYWNjZXNzaWJpbGl0eVRhYmxlRGl2OiBEaXYgdGhhdCB0aGUgdGFibGUgaXMgcGxhY2VkIGluXG4gKi9cbmZ1bmN0aW9uIGNyZWF0ZUFjY2Vzc2liaWxpdHlUYWJsZShcbiAgICBvcHRpb25zOiBJR3JhcGhPcHRpb25zLFxuICAgIGNzczogSUNzcyxcbiAgICBkYXRhU2V0OiAoSUJhciB8IElMaW5lIHwgSURhc2hlZExpbmUpW10sXG4gICAgYWNjZXNzaWJpbGl0eVRhYmxlRGl2OiBIVE1MRWxlbWVudCxcbik6IHZvaWQge1xuICAgIGNvbnN0IG51bVNlcmllcyA9IGRhdGFTZXQubGVuZ3RoO1xuICAgIGNvbnN0IGNsdXN0ZXJlZCA9IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzO1xuICAgIGxldCB4UG9pbnRzID0gZGF0YVNldFswXSA/IGRhdGFTZXRbMF0ucG9pbnRzLmxlbmd0aCA6IDA7XG4gICAgbGV0IHRyLCB0ZCwgdGg7XG5cbiAgICBjb25zdCB0YWJsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJUQUJMRVwiKSBhcyBIVE1MVGFibGVFbGVtZW50O1xuICAgIHRhYmxlLnNldEF0dHJpYnV0ZShcImlkXCIsIG9wdGlvbnMudGl0bGUgKyBcIi10YWJsZS1jb250ZW50XCIpO1xuICAgIHRhYmxlLmJvcmRlciA9IFwiMVwiO1xuICAgIGlmIChudW1TZXJpZXMgPiAwKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSAtMTsgaSA8IG51bVNlcmllczsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoaSA9PT0gLTEpIHtcbiAgICAgICAgICAgICAgICB0ciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJUUlwiKTtcbiAgICAgICAgICAgICAgICB0YWJsZS5hcHBlbmRDaGlsZCh0cik7XG4gICAgICAgICAgICAgICAgaWYgKG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMubmFtZS5sZW5ndGggIT09IDApIHtcbiAgICAgICAgICAgICAgICAgICAgdGggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiVEhcIik7XG4gICAgICAgICAgICAgICAgICAgIHRoLnNldEF0dHJpYnV0ZShcInNjb3BlXCIsIFwiY29sXCIpO1xuICAgICAgICAgICAgICAgICAgICB0aC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLm5hbWUpKTtcbiAgICAgICAgICAgICAgICAgICAgdHIuYXBwZW5kQ2hpbGQodGgpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgeFBvaW50czsgaisrKSB7XG4gICAgICAgICAgICAgICAgICAgIHRyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIlRSXCIpO1xuICAgICAgICAgICAgICAgICAgICB0YWJsZS5hcHBlbmRDaGlsZCh0cik7XG4gICAgICAgICAgICAgICAgICAgIHRoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIlRIXCIpO1xuICAgICAgICAgICAgICAgICAgICB0aC5zZXRBdHRyaWJ1dGUoXCJzY29wZVwiLCBcInJvd1wiKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNsdXN0ZXJlZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGguYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUob3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXNbal0pKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChjc3MuYXhpc0Nzcy5udW1iZXJzLnhGb3JtYXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG51bSA9IGNzcy5heGlzQ3NzLm51bWJlcnMueEZvcm1hdEZvckFjY1RhYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBjc3MuYXhpc0Nzcy5udW1iZXJzLnhGb3JtYXRGb3JBY2NUYWJsZShkYXRhU2V0W2kgKyAxXS5wb2ludHNbal0ueClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IGNzcy5heGlzQ3NzLm51bWJlcnMueEZvcm1hdChkYXRhU2V0W2kgKyAxXS5wb2ludHNbal0ueCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShudW0pKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGoudG9TdHJpbmcoKSkpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGlmICh0aC5pbm5lclRleHQubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ci5hcHBlbmRDaGlsZCh0aCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHhQb2ludHMgPSBkYXRhU2V0WzBdXG4gICAgICAgICAgICAgICAgICAgID8gZGF0YVNldFswXS5wb2ludHMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIDogY2x1c3RlcmVkXG4gICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIDogZGF0YVNldFtpXS5wb2ludHMubGVuZ3RoO1xuICAgICAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgeFBvaW50czsgaisrKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChqID09PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGF0YVNldFtpXS5uYW1lLmxlbmd0aCAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIlRIXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoLnNldEF0dHJpYnV0ZShcInNjb3BlXCIsIFwiY29sXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGRhdGFTZXRbaV0ubmFtZSkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhYmxlLmdldEVsZW1lbnRzQnlUYWdOYW1lKFwidHJcIilbal0uYXBwZW5kQ2hpbGQodGgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIlREXCIpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCB5VmFsdWUgPSBOdW1iZXIoXG4gICAgICAgICAgICAgICAgICAgICAgICAoY3NzLmF4aXNDc3MubnVtYmVycy5vZmZzZXRWYWx1ZXNGb3JBY2NUYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gY3NzLmF4aXNDc3MubnVtYmVycy5vZmZzZXRWYWx1ZXNGb3JBY2NUYWJsZShkYXRhU2V0W2ldLnBvaW50c1tqXS55KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogZGF0YVNldFtpXS5wb2ludHNbal0ueVxuICAgICAgICAgICAgICAgICAgICAgICAgKS50b0ZpeGVkKDIpLFxuICAgICAgICAgICAgICAgICAgICApO1xuXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGZvcm1hdHRlZFZhbHVlID0gY3NzLmF4aXNDc3MubnVtYmVycy5mb3JtYXRZVmFsdWVzRm9yQWNjVGFibGVcbiAgICAgICAgICAgICAgICAgICAgICAgID8gY3NzLmF4aXNDc3MubnVtYmVycy5mb3JtYXRZVmFsdWVzRm9yQWNjVGFibGUoeVZhbHVlKVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB5VmFsdWUudG9TdHJpbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgdGQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoZm9ybWF0dGVkVmFsdWUpKTtcbiAgICAgICAgICAgICAgICAgICAgdGFibGUuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJ0clwiKVtqICsgMV0uYXBwZW5kQ2hpbGQodGQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFjY2Vzc2liaWxpdHlUYWJsZURpdi5hcHBlbmRDaGlsZCh0YWJsZSk7XG59XG5cbi8qKlxuICogc2V0VXBFdmVudExpc3RlbmVyczogU2V0cyB1cCBhbGwgdGhlIGV2ZW50IGxpc3RlbmVycyBmb3IgdGhlIGdyYXBoXG4gKiBAcGFyYW0ge0hUTUxDYW52YXNFbGVtZW50fSBjYW52YXM6IENhbnZhcyB3aGVyZSBldmVudCBsaXN0ZW5lcnMgd291bGQgaW50ZXJhY3Qgd2l0aFxuICogQHBhcmFtIHtJRXZlbnRzfSBldmVudHM6IEV2ZW50cyB0byBhdHRhdGNoIHRvIGV2ZW50IGxpc3RlbmVyc1xuICogQHBhcmFtIHsoSUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmUpW119IGRhdGFTZXQ6IEFycmF5IGNvbnRhaW5pbmcgZWFjaCBzZXJpZXMgb2YgZWl0aGVyIGxpbmVzLCBkYXNoZWQgbGluZXMsIG9yIGJhcnNcbiAqL1xuZnVuY3Rpb24gc2V0VXBFdmVudExpc3RlbmVycyhcbiAgICBjYW52YXM6IEN1c3RvbUhUTUxDYW52YXNFbGVtZW50LFxuICAgIGV2ZW50czogSUV2ZW50cyxcbiAgICBkYXRhU2V0OiAoSUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmUpW10sXG4gICAgcGl4ZWxSYXRpbzogbnVtYmVyLFxuKTogdm9pZCB7XG4gICAgaWYgKGV2ZW50cykge1xuICAgICAgICBpZiAoIWNhbnZhcy5ncmFwaEV2ZW50cykge1xuICAgICAgICAgICAgY2FudmFzLmdyYXBoRXZlbnRzID0ge307XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY2FudmFzLmdyYXBoRXZlbnRzICYmIGNhbnZhcy5ncmFwaEV2ZW50cy5tb3VzZW1vdmVFdmVudCkge1xuICAgICAgICAgICAgY2FudmFzLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJtb3VzZW1vdmVcIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlbW92ZUV2ZW50KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjYW52YXMuZ3JhcGhFdmVudHMgJiYgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlZG93bkV2ZW50KSB7XG4gICAgICAgICAgICBjYW52YXMucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1vdXNlZG93blwiLCBjYW52YXMuZ3JhcGhFdmVudHMubW91c2Vkb3duRXZlbnQpO1xuICAgICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInRvdWNoc3RhcnRcIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlZG93bkV2ZW50KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjYW52YXMuZ3JhcGhFdmVudHMgJiYgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlbGVhdmVFdmVudCkge1xuICAgICAgICAgICAgY2FudmFzLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsIGNhbnZhcy5ncmFwaEV2ZW50cy5tb3VzZWxlYXZlRXZlbnQpO1xuICAgICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInRvdWNoZW5kXCIsIGNhbnZhcy5ncmFwaEV2ZW50cy5tb3VzZWxlYXZlRXZlbnQpO1xuICAgICAgICB9XG5cbiAgICAgICAgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlZG93bkV2ZW50ID0gZnVuY3Rpb24gKGU6IE1vdXNlRXZlbnQgfCBUb3VjaEV2ZW50KTogdm9pZCB7XG4gICAgICAgICAgICBjb25zdCByZWN0ID0gY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgY29uc3QgdXNlclggPVxuICAgICAgICAgICAgICAgIGUgaW5zdGFuY2VvZiBNb3VzZUV2ZW50ID8gZS5jbGllbnRYIC0gcmVjdC5sZWZ0IDogZS50b3VjaGVzID8gZS50b3VjaGVzWzBdLmNsaWVudFggLSByZWN0LmxlZnQgOiAwO1xuICAgICAgICAgICAgY29uc3QgdXNlclkgPVxuICAgICAgICAgICAgICAgIGUgaW5zdGFuY2VvZiBNb3VzZUV2ZW50ID8gZS5jbGllbnRZIC0gcmVjdC50b3AgOiBlLnRvdWNoZXMgPyBlLnRvdWNoZXNbMF0uY2xpZW50WSAtIHJlY3QudG9wIDogMDtcbiAgICAgICAgICAgIGNvbnN0IG51bURhdGEgPSBkYXRhU2V0Lmxlbmd0aDtcbiAgICAgICAgICAgIGxldCBudW1Qb2ludHMgPSAwO1xuICAgICAgICAgICAgbGV0IG9uRGF0YSA9IGZhbHNlO1xuXG4gICAgICAgICAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuXG4gICAgICAgICAgICBsZXQgbGluZURhdGFTZXRzID0gZGF0YVNldC5maWx0ZXIoKHNlcmllczogSUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmUpID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gaXNMaW5lKHNlcmllcyk7XG4gICAgICAgICAgICB9KSBhcyBJTGluZVtdO1xuXG4gICAgICAgICAgICBsaW5lRGF0YVNldHMgPSBsaW5lRGF0YVNldHMucmV2ZXJzZSgpO1xuXG4gICAgICAgICAgICBjb25zdCBwYXRoTGlzdCA9IGlzSUVvck9sZEVkZ2UoKSA/IGNhbnZhcy5pZVBhdGhMaXN0IDogY2FudmFzLnBhdGhMaXN0O1xuXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxpbmVEYXRhU2V0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIGlmIChsaW5lRGF0YVNldHNbaV0uZW5hYmxlTGluZUhvdmVyKSB7XG4gICAgICAgICAgICAgICAgICAgIGN0eC5saW5lV2lkdGggPSBsaW5lRGF0YVNldHNbaV0uY3NzLndpZHRoICsgMTAgKiBkZXZpY2VQaXhlbFJhdGlvO1xuICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAoY3R4LmlzUG9pbnRJblN0cm9rZSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5pc1BvaW50SW5TdHJva2UoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhdGhMaXN0W2xpbmVEYXRhU2V0cy5sZW5ndGggLSBpIC0gMV0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJYICogcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclkgKiBwaXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICkpIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAoaXNJRW9yT2xkRWRnZSgpICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY3R4LmlzUG9pbnRJblBhdGgoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhdGhMaXN0W2xpbmVEYXRhU2V0cy5sZW5ndGggLSBpIC0gMV0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJYICogcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclkgKiBwaXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICkpXG4gICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25EYXRhID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50cy5jbGlja09uKGxpbmVEYXRhU2V0c1tpXS5uYW1lLCB1c2VyWCwgdXNlclksIHVzZXJYLCB1c2VyWSwgdXNlclgsIHVzZXJZLCB0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIG51bVBvaW50cyA9IGxpbmVEYXRhU2V0c1tpXS5wb2ludHMubGVuZ3RoO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGxpbmVEYXRhU2V0c1tpXS5lbmFibGVIb3Zlck9uQWxsUG9pbnRzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCBudW1Qb2ludHM7IGorKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ucG9pbnRzW2pdLmNvb3Jkcy54MSAhPT0gMCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS5jb29yZHMueDIgIT09IDAgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5wb2ludHNbal0uY29vcmRzLnkxICE9PSAwICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ucG9pbnRzW2pdLmNvb3Jkcy55MiAhPT0gMFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50cy5jbGlja09uKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5uYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5wb2ludHNbal0ueCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ucG9pbnRzW2pdLnksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS5jb29yZHMueFZhbE9uR3JhcGgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS5jb29yZHMueVZhbE9uR3JhcGgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbnVtRGF0YTsgaSsrKSB7XG4gICAgICAgICAgICAgICAgbnVtUG9pbnRzID0gZGF0YVNldFtpXS5wb2ludHMubGVuZ3RoO1xuICAgICAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgbnVtUG9pbnRzOyBqKyspIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeTEgPSBNYXRoLm1pbihkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueTIsIGRhdGFTZXRbaV0ucG9pbnRzW2pdLmNvb3Jkcy55MSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHkyID0gTWF0aC5tYXgoZGF0YVNldFtpXS5wb2ludHNbal0uY29vcmRzLnkyLCBkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueTEpO1xuICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICB1c2VyWCA+PSBkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueDEgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJYIDw9IGRhdGFTZXRbaV0ucG9pbnRzW2pdLmNvb3Jkcy54MiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgdXNlclkgPj0geTEgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJZIDw9IHkyXG4gICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25EYXRhID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50cy5jbGlja09uKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFTZXRbaV0ubmFtZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYXRhU2V0W2ldLnBvaW50c1tqXS54LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFTZXRbaV0ucG9pbnRzW2pdLnksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlclksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YVNldFtpXS5wb2ludHNbal0uY29vcmRzLnhWYWxPbkdyYXBoLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFTZXRbaV0ucG9pbnRzW2pdLmNvb3Jkcy55VmFsT25HcmFwaCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICghb25EYXRhICYmIGV2ZW50cy5jbGlja09mZikge1xuICAgICAgICAgICAgICAgIGV2ZW50cy5jbGlja09mZih1c2VyWCwgdXNlclkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIGNhbnZhcy5ncmFwaEV2ZW50cy5tb3VzZW1vdmVFdmVudCA9IGZ1bmN0aW9uIChlOiBNb3VzZUV2ZW50IHwgVG91Y2hFdmVudCk6IHZvaWQge1xuICAgICAgICAgICAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgICAgIGNvbnN0IHVzZXJYID1cbiAgICAgICAgICAgICAgICBlIGluc3RhbmNlb2YgTW91c2VFdmVudCA/IGUuY2xpZW50WCAtIHJlY3QubGVmdCA6IGUudG91Y2hlcyA/IGUudG91Y2hlc1swXS5jbGllbnRYIC0gcmVjdC5sZWZ0IDogMDtcbiAgICAgICAgICAgIGNvbnN0IHVzZXJZID1cbiAgICAgICAgICAgICAgICBlIGluc3RhbmNlb2YgTW91c2VFdmVudCA/IGUuY2xpZW50WSAtIHJlY3QudG9wIDogZS50b3VjaGVzID8gZS50b3VjaGVzWzBdLmNsaWVudFkgLSByZWN0LnRvcCA6IDA7XG4gICAgICAgICAgICBjb25zdCBudW1EYXRhID0gZGF0YVNldC5sZW5ndGg7XG4gICAgICAgICAgICBsZXQgbnVtUG9pbnRzID0gMDtcbiAgICAgICAgICAgIGxldCBvbkRhdGEgPSBmYWxzZTtcblxuICAgICAgICAgICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKTtcblxuICAgICAgICAgICAgbGV0IGxpbmVEYXRhU2V0cyA9IGRhdGFTZXQuZmlsdGVyKChzZXJpZXM6IElMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGlzTGluZShzZXJpZXMpO1xuICAgICAgICAgICAgfSkgYXMgSUxpbmVbXTtcblxuICAgICAgICAgICAgbGluZURhdGFTZXRzID0gbGluZURhdGFTZXRzLnJldmVyc2UoKTtcblxuICAgICAgICAgICAgY29uc3QgcGF0aExpc3QgPSBpc0lFb3JPbGRFZGdlKCkgPyBjYW52YXMuaWVQYXRoTGlzdCA6IGNhbnZhcy5wYXRoTGlzdDtcblxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaW5lRGF0YVNldHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAobGluZURhdGFTZXRzW2ldLmVuYWJsZUxpbmVIb3Zlcikge1xuICAgICAgICAgICAgICAgICAgICBjdHgubGluZVdpZHRoID0gbGluZURhdGFTZXRzW2ldLmNzcy53aWR0aCArIDEwICogZGV2aWNlUGl4ZWxSYXRpbztcbiAgICAgICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgKGN0eC5pc1BvaW50SW5TdHJva2UgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdHguaXNQb2ludEluU3Ryb2tlKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXRoTGlzdFtsaW5lRGF0YVNldHMubGVuZ3RoIC0gaSAtIDFdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VyWCAqIHBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJZICogcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApKSB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgKGlzSUVvck9sZEVkZ2UoKSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5pc1BvaW50SW5QYXRoKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXRoTGlzdFtsaW5lRGF0YVNldHMubGVuZ3RoIC0gaSAtIDFdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VyWCAqIHBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJZICogcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uRGF0YSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICBldmVudHMuaG92ZXJPbihsaW5lRGF0YVNldHNbaV0ubmFtZSwgdXNlclgsIHVzZXJZLCB1c2VyWCwgdXNlclksIHVzZXJYLCB1c2VyWSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBudW1Qb2ludHMgPSBsaW5lRGF0YVNldHNbaV0ucG9pbnRzLmxlbmd0aDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChsaW5lRGF0YVNldHNbaV0uZW5hYmxlSG92ZXJPbkFsbFBvaW50cykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgbnVtUG9pbnRzOyBqKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS5jb29yZHMueDEgIT09IDAgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5wb2ludHNbal0uY29vcmRzLngyICE9PSAwICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ucG9pbnRzW2pdLmNvb3Jkcy55MSAhPT0gMCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS5jb29yZHMueTIgIT09IDBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBldmVudHMuaG92ZXJPbihcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ubmFtZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lRGF0YVNldHNbaV0ucG9pbnRzW2pdLngsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZURhdGFTZXRzW2ldLnBvaW50c1tqXS55LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJYLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJZLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5wb2ludHNbal0uY29vcmRzLnhWYWxPbkdyYXBoLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVEYXRhU2V0c1tpXS5wb2ludHNbal0uY29vcmRzLnlWYWxPbkdyYXBoLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG51bURhdGE7IGkrKykge1xuICAgICAgICAgICAgICAgIG51bVBvaW50cyA9IGRhdGFTZXRbaV0ucG9pbnRzLmxlbmd0aDtcblxuICAgICAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgbnVtUG9pbnRzOyBqKyspIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeTEgPSBNYXRoLm1pbihkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueTIsIGRhdGFTZXRbaV0ucG9pbnRzW2pdLmNvb3Jkcy55MSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHkyID0gTWF0aC5tYXgoZGF0YVNldFtpXS5wb2ludHNbal0uY29vcmRzLnkyLCBkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueTEpO1xuICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICB1c2VyWCA+PSBkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueDEgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJYIDw9IGRhdGFTZXRbaV0ucG9pbnRzW2pdLmNvb3Jkcy54MiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgdXNlclkgPj0geTEgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgIHVzZXJZIDw9IHkyXG4gICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25EYXRhID0gdHJ1ZTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgZXZlbnRzLmhvdmVyT24oXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YVNldFtpXS5uYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFTZXRbaV0ucG9pbnRzW2pdLngsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YVNldFtpXS5wb2ludHNbal0ueSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VyWCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VyWSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYXRhU2V0W2ldLnBvaW50c1tqXS5jb29yZHMueFZhbE9uR3JhcGgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YVNldFtpXS5wb2ludHNbal0uY29vcmRzLnlWYWxPbkdyYXBoLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoIW9uRGF0YSAmJiBldmVudHMuaG92ZXJPZmYpIHtcbiAgICAgICAgICAgICAgICBldmVudHMuaG92ZXJPZmYodXNlclgsIHVzZXJZKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICBjYW52YXMuZ3JhcGhFdmVudHMubW91c2VsZWF2ZUV2ZW50ID0gZnVuY3Rpb24gKGU6IE1vdXNlRXZlbnQgfCBUb3VjaEV2ZW50KTogdm9pZCB7XG4gICAgICAgICAgICBpZiAoZSBpbnN0YW5jZW9mIE1vdXNlRXZlbnQgJiYgZXZlbnRzLmhvdmVyT2ZmKSB7XG4gICAgICAgICAgICAgICAgZXZlbnRzLmhvdmVyT2ZmKDAsIDApO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudHMuY2xpY2tPZmYpIHtcbiAgICAgICAgICAgICAgICBldmVudHMuY2xpY2tPZmYoMCwgMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWRvd25cIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlZG93bkV2ZW50KTtcbiAgICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInRvdWNoc3RhcnRcIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlZG93bkV2ZW50KTtcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZW1vdmVcIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlbW92ZUV2ZW50KTtcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsIGNhbnZhcy5ncmFwaEV2ZW50cy5tb3VzZWxlYXZlRXZlbnQpO1xuICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwidG91Y2hlbmRcIiwgY2FudmFzLmdyYXBoRXZlbnRzLm1vdXNlbGVhdmVFdmVudCk7XG4gICAgfVxufVxuXG4vKipcbiAqIGRyYXdHcmlkOiBEcmF3cyB0aGUgZ3JhcGgncyBncmlkIGxpbmVzIGFuZCB3cml0ZXMgaW4gdGhlIGF4aXMgbWV0cmljc1xuICogQHBhcmFtIHtDYW52YXNSZW5kZXJpbmdDb250ZXh0MkR9IGN0eDogVXNlZCB0byBkcmF3IG9uIGNhbnZhc1xuICogQHBhcmFtIHtudW1iZXJ9IHdpZHRoOiBjYW52YXMgd2lkdGhcbiAqIEBwYXJhbSB7bnVtYmVyfSBoZWlnaHQ6IGNhbnZhcyBoZWlnaHRcbiAqIEBwYXJhbSB7SUF4aXNDc3N9IGNzczogc3R5bGluZyBmb3IgdGhlIHggYW5kIHkgYXhpc1xuICogQHBhcmFtIHtJUGFkZGluZ30gcGFkZGluZzogcGFkZGluZyBvcHRpb25zXG4gKiBAcGFyYW0ge0lBeGlzT3B0aW9uc30gYXhpc09wdGlvbnM6IGF4aXMgb3B0aW9uc1xuICogQHBhcmFtIHtib29sZWFufSBoYXNCYXJzOiB3aGV0aGVyIHRoZSBncmFwaCBoYXMgYmFyc1xuICovXG5leHBvcnQgZnVuY3Rpb24gZHJhd0dyaWQoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgICBjc3M6IElBeGlzQ3NzLFxuICAgIHBhZGRpbmc6IElQYWRkaW5nLFxuICAgIGF4aXNPcHRpb25zOiBJQXhpc09wdGlvbnMsXG4gICAgaGFzQmFyczogYm9vbGVhbixcbiAgICBvZmZzZXQ/OiB7XG4gICAgICAgIHk/OiBcImJvdHRvbVwiIHwgXCJ0b3BcIiB8IFwiYm90aFwiO1xuICAgICAgICB4PzogXCJsZWZ0XCIgfCBcInJpZ2h0XCIgfCBcImJvdGhcIjtcbiAgICB9LFxuKTogdm9pZCB7XG4gICAgY29uc3QgeE51bVRpY2tzID0gYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzID8gYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aCA6IGF4aXNPcHRpb25zLnhBeGlzLnRpY2tzO1xuICAgIGNvbnN0IHlOdW1UaWNrcyA9IGF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lcyA/IGF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGggOiBheGlzT3B0aW9ucy55QXhpcy50aWNrcztcblxuICAgIGNvbnN0IHhHYXAgPSBoYXNCYXJzXG4gICAgICAgID8gKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCkgLyB4TnVtVGlja3NcbiAgICAgICAgOiAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0KSAvICh4TnVtVGlja3MgLSAxKTsgLy8gRGlzdGFuY2UgYmV0d2VlbiBlYWNoIHgtYXhpcyB0aWNrXG5cbiAgICBsZXQgeUdhcCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tKSAvICh5TnVtVGlja3MgLSAxKTsgLy8gRGlzdGFuY2UgYmV0d2VlbiBlYWNoIHktYXhpcyB0aWNrIHdpdGhvdXQgYW55IG9mZnNldFxuICAgIGNvbnN0IHhBbGlnbiA9IGhhc0JhcnMgPyB4R2FwIC8gMiA6IDA7IC8vIHRvIGNlbnRyZSB4LWF4aXMgZm9yIGJhciBncmFwaHNcblxuICAgIGNvbnN0IGhhbGZHYXBWYWwgPSB5R2FwIC8gMjtcbiAgICBjb25zdCB5Qm90dG9tT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwiYm90dG9tXCIpID8gaGFsZkdhcFZhbCA6IDA7XG4gICAgY29uc3QgeVRvcE9mZnNldCA9IG9mZnNldCAmJiBvZmZzZXQueSAmJiAob2Zmc2V0LnkgPT09IFwiYm90aFwiIHx8IG9mZnNldC55ID09PSBcInRvcFwiKSA/IGhhbGZHYXBWYWwgOiAwO1xuXG4gICAgeUdhcCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tIC0gKHlCb3R0b21PZmZzZXQgKyB5VG9wT2Zmc2V0KSkgLyAoeU51bVRpY2tzIC0gMSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHhOdW1UaWNrczsgaSsrKSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBjc3MubnVtYmVycy5jb2xvdXI7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSBjc3MuZ3JpZExpbmVXaWR0aDtcblxuICAgICAgICAvLyBGaXggaW1wbGVtZW50YXRpb24gZm9yIGRyYXdpbmcgeC1ncmlkbGluZXMgd2hlbiB0aGVyZSBhcmUgYmFycyAoa2luZGEgaGFja3kpXG4gICAgICAgIC8vIE9ubHkgZHJhdyBncmlkbGluZSBpZiBpdCdzIHRoZSBheGlzIGxpbmUsIG9yIGlmIGluZGljYXRlZCBpbiBvcHRpb25zXG4gICAgICAgIGlmIChheGlzT3B0aW9ucy54QXhpcy5kcmF3R3JpZExpbmVzIHx8IGkgPT09IDApIHtcbiAgICAgICAgICAgIGlmIChpID09PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKGF4aXNPcHRpb25zLnhBeGlzLmRyYXdHcmlkTGluZXMgJiYgaGFzQmFycykge1xuICAgICAgICAgICAgICAgICAgICBjdHgubGluZVdpZHRoID0gY3NzLmdyaWRMaW5lV2lkdGg7XG4gICAgICAgICAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGNzcy5ncmlkTGluZUNvbG91cjtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIERyYXcgZmlyc3QgZ3JpZGxpbmVcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeCA9IE1hdGgucm91bmQoeEdhcCAqIGkgKyBwYWRkaW5nLmxlZnQgKyB4QWxpZ24pO1xuICAgICAgICAgICAgICAgICAgICBjdHgubW92ZVRvKHgsIGhlaWdodCAtIHBhZGRpbmcuYm90dG9tKTtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmxpbmVUbyh4LCBwYWRkaW5nLnRvcCk7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gRHJhdyBsYXN0IGxpbmVcbiAgICAgICAgICAgICAgICAgICAgY3R4Lm1vdmVUbyh3aWR0aCAtIHBhZGRpbmcucmlnaHQsIGhlaWdodCAtIHBhZGRpbmcuYm90dG9tKTtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmxpbmVUbyh3aWR0aCAtIHBhZGRpbmcucmlnaHQsIHBhZGRpbmcudG9wKTtcbiAgICAgICAgICAgICAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoYXhpc09wdGlvbnMueEF4aXMuZHJhd1RpY2tzICYmIGhhc0JhcnMpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAoYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZVRpY2tzICYmIGF4aXNPcHRpb25zLnhBeGlzLmluY2x1ZGVUaWNrcy5pbmRleE9mKGkpICE9PSAtMSkgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICghYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIWF4aXNPcHRpb25zLnhBeGlzLnJlbW92ZU9ubHlGaXJzdEFuZExhc3RUaWNrKVxuICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICghKGF4aXNPcHRpb25zLnhBeGlzLnJlbW92ZVRpY2tzICYmIGF4aXNPcHRpb25zLnhBeGlzLnJlbW92ZVRpY2tzLmluZGV4T2YoaSkgIT09IC0xKSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5saW5lV2lkdGggPSBjc3MuZ3JpZExpbmVXaWR0aDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjc3MuZ3JpZExpbmVDb2xvdXI7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB4UG9zaXRpb24gPSBNYXRoLnJvdW5kKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBoYXNCYXJzID8geEdhcCAqIGkgKyBwYWRkaW5nLmxlZnQgKyB4QWxpZ24gOiB4R2FwICogaSArIHBhZGRpbmcubGVmdCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHlQb3NpdGlvbiA9IE1hdGgucm91bmQoaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF4aXNPcHRpb25zLnhBeGlzLmRyYXdUaWNrcyhjdHgsIHhQb3NpdGlvbiwgeVBvc2l0aW9uKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gUm91bmRpbmcgdG8gcHJldmVudCB0aGUgY2FudmFzIGRyYXdpbmcgdGhlIGxpbmVzIHR3aWNlIGFzIHdpZGUgYXMgdGhleSBhcmVcbiAgICAgICAgICAgICAgICBjb25zdCB4ID0gTWF0aC5yb3VuZCh4R2FwICogaSArIHBhZGRpbmcubGVmdCArIHhBbGlnbik7XG4gICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgICAgICAgIGlmIChoYXNCYXJzKSB7XG4gICAgICAgICAgICAgICAgICAgIGN0eC5tb3ZlVG8oeCwgaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20pO1xuICAgICAgICAgICAgICAgICAgICBjdHgubGluZVRvKHgsIHBhZGRpbmcudG9wKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBjdHgubW92ZVRvKHgsIGhlaWdodCAtIHBhZGRpbmcuYm90dG9tKTtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmxpbmVUbyh4LCBwYWRkaW5nLnRvcCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChheGlzT3B0aW9ucy54QXhpcy5kcmF3VGlja3MpIHtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAoYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIChpID09PSAwIHx8IGkgPT09IHhOdW1UaWNrcyAtIDEpKSB8fFxuICAgICAgICAgICAgICAgIChheGlzT3B0aW9ucy54QXhpcy5yZW1vdmVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiBpID4gMCAmJiBpIDwgeE51bVRpY2tzIC0gMSkgfHxcbiAgICAgICAgICAgICAgICAoYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZVRpY2tzICYmIGF4aXNPcHRpb25zLnhBeGlzLmluY2x1ZGVUaWNrcy5pbmRleE9mKGkpICE9PSAtMSkgfHxcbiAgICAgICAgICAgICAgICAoIWF4aXNPcHRpb25zLnhBeGlzLmluY2x1ZGVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiAhYXhpc09wdGlvbnMueEF4aXMucmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2spXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICBpZiAoIShheGlzT3B0aW9ucy54QXhpcy5yZW1vdmVUaWNrcyAmJiBheGlzT3B0aW9ucy54QXhpcy5yZW1vdmVUaWNrcy5pbmRleE9mKGkpICE9PSAtMSkpIHtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IGNzcy5ncmlkTGluZVdpZHRoO1xuICAgICAgICAgICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjc3MuZ3JpZExpbmVDb2xvdXI7XG5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeFBvc2l0aW9uID0gTWF0aC5yb3VuZChoYXNCYXJzID8geEdhcCAqIGkgKyBwYWRkaW5nLmxlZnQgKyB4QWxpZ24gOiB4R2FwICogaSArIHBhZGRpbmcubGVmdCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHlQb3NpdGlvbiA9IE1hdGgucm91bmQoaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20pO1xuICAgICAgICAgICAgICAgICAgICBheGlzT3B0aW9ucy54QXhpcy5kcmF3VGlja3MoY3R4LCB4UG9zaXRpb24sIHlQb3NpdGlvbik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyB5LWF4aXMgZ3JpZGxpbmVzIGFuZCBtZXRyaWNzXG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHlOdW1UaWNrczsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHlQb3NpdGlvbiA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0geUdhcCAqIGkgLSB5Qm90dG9tT2Zmc2V0O1xuXG4gICAgICAgIGlmIChheGlzT3B0aW9ucy55QXhpcy5kcmF3R3JpZExpbmVzKSB7XG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gY3NzLmdyaWRMaW5lV2lkdGg7XG4gICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjc3MuZ3JpZExpbmVDb2xvdXI7XG4gICAgICAgICAgICBpZiAoIWhhc0JhcnMgJiYgaSAhPT0gMCAmJiBheGlzT3B0aW9ucy55QXhpcy5ncmlkU3R5bGUgPT0gXCJkYXNoZWRcIikge1xuICAgICAgICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgICAgICAgIGN0eC5zZXRMaW5lRGFzaChbMSwgNl0pO1xuICAgICAgICAgICAgICAgIGN0eC5tb3ZlVG8ocGFkZGluZy5sZWZ0LCB5UG9zaXRpb24pO1xuICAgICAgICAgICAgICAgIGN0eC5saW5lVG8od2lkdGggLSBwYWRkaW5nLnJpZ2h0LCB5UG9zaXRpb24pO1xuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICgoIWhhc0JhcnMgJiYgaSAhPT0gMCkgfHwgaGFzQmFycykge1xuICAgICAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcblxuICAgICAgICAgICAgICAgIGN0eC5tb3ZlVG8ocGFkZGluZy5sZWZ0LCB5UG9zaXRpb24pO1xuICAgICAgICAgICAgICAgIGN0eC5saW5lVG8od2lkdGggLSBwYWRkaW5nLnJpZ2h0LCB5UG9zaXRpb24pO1xuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChheGlzT3B0aW9ucy55QXhpcy5kcmF3VGlja3MpIHtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAoYXhpc09wdGlvbnMueUF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIChpID09PSAwIHx8IGkgPT09IHlOdW1UaWNrcyAtIDEpKSB8fFxuICAgICAgICAgICAgICAgIChheGlzT3B0aW9ucy55QXhpcy5yZW1vdmVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiBpID4gMCAmJiBpIDwgeU51bVRpY2tzIC0gMSkgfHxcbiAgICAgICAgICAgICAgICAoYXhpc09wdGlvbnMueUF4aXMuaW5jbHVkZVRpY2tzICYmIGF4aXNPcHRpb25zLnlBeGlzLmluY2x1ZGVUaWNrcy5pbmRleE9mKGkpICE9PSAtMSkgfHxcbiAgICAgICAgICAgICAgICAoIWF4aXNPcHRpb25zLnlBeGlzLmluY2x1ZGVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiAhYXhpc09wdGlvbnMueUF4aXMucmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2spXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICBpZiAoIShheGlzT3B0aW9ucy55QXhpcy5yZW1vdmVUaWNrcyAmJiBheGlzT3B0aW9ucy55QXhpcy5yZW1vdmVUaWNrcy5pbmRleE9mKGkpICE9PSAtMSkpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeFBvc2l0aW9uID0gcGFkZGluZy5sZWZ0O1xuICAgICAgICAgICAgICAgICAgICBheGlzT3B0aW9ucy55QXhpcy5kcmF3VGlja3MoY3R4LCB4UG9zaXRpb24sIHlQb3NpdGlvbik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZHJhd0F4ZXNUaWNrcyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGhlaWdodDogbnVtYmVyLFxuICAgIGNzczogSUF4aXNDc3MsXG4gICAgcGFkZGluZzogSVBhZGRpbmcsXG4gICAgYXhpc09wdGlvbnM6IElBeGlzT3B0aW9ucyxcbiAgICBoYXNCYXJzOiBib29sZWFuLFxuICAgIG9mZnNldD86IHtcbiAgICAgICAgeT86IFwiYm90dG9tXCIgfCBcInRvcFwiIHwgXCJib3RoXCI7XG4gICAgICAgIHg/OiBcImxlZnRcIiB8IFwicmlnaHRcIiB8IFwiYm90aFwiO1xuICAgIH0sXG4pOiB2b2lkIHtcbiAgICBjb25zdCB4TnVtVGlja3MgPSBheGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMgPyBheGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoIDogYXhpc09wdGlvbnMueEF4aXMudGlja3M7XG4gICAgY29uc3QgeU51bVRpY2tzID0gYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzID8gYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aCA6IGF4aXNPcHRpb25zLnlBeGlzLnRpY2tzO1xuXG4gICAgY29uc3QgeEdhcCA9IGhhc0JhcnNcbiAgICAgICAgPyAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0KSAvIHhOdW1UaWNrc1xuICAgICAgICA6ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8gKHhOdW1UaWNrcyAtIDEpOyAvLyBEaXN0YW5jZSBiZXR3ZWVuIGVhY2ggeC1heGlzIHRpY2tcblxuICAgIGxldCB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20pIC8gKHlOdW1UaWNrcyAtIDEpOyAvLyBEaXN0YW5jZSBiZXR3ZWVuIGVhY2ggeS1heGlzIHRpY2sgd2l0aG91dCBhbnkgb2Zmc2V0XG4gICAgY29uc3QgeEFsaWduID0gaGFzQmFycyA/IHhHYXAgLyAyIDogMDsgLy8gdG8gY2VudHJlIHgtYXhpcyBmb3IgYmFyIGdyYXBoc1xuXG4gICAgY29uc3QgaGFsZkdhcFZhbCA9IHlHYXAgLyAyO1xuICAgIGNvbnN0IHlCb3R0b21PZmZzZXQgPSBvZmZzZXQgJiYgb2Zmc2V0LnkgJiYgKG9mZnNldC55ID09PSBcImJvdGhcIiB8fCBvZmZzZXQueSA9PT0gXCJib3R0b21cIikgPyBoYWxmR2FwVmFsIDogMDtcbiAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5TnVtVGlja3MgLSAxKTtcblxuICAgIGxldCBjdXJyTWV0cmljID0gXCJcIjsgLy8gVHJhY2tzIHRoZSBjdXJyZW50IG51bWJlciBiZWluZyBkcmF3biBvblxuICAgIGNvbnN0IGZvbnRTaXplID0gaXNOdW1iZXIoY3NzLm51bWJlcnMuc2l6ZSkgPyBjc3MubnVtYmVycy5zaXplLnRvU3RyaW5nKCkgKyBcInB4XCIgOiBjc3MubnVtYmVycy5zaXplO1xuXG4gICAgLy8gRHJhdyB4LWF4aXMgZ3JpZGxpbmVzIGFuZCBtZXRyaWNzXG4gICAgY29uc3QgeEF4aXNGb250V2VpZ2h0ID0gY3NzLm51bWJlcnMueEF4aXNXZWlnaHQgPyBjc3MubnVtYmVycy54QXhpc1dlaWdodCA6IFwibm9ybWFsXCI7XG4gICAgY29uc3QgeEF4aXNGb250TmFtZSA9IGNzcy5udW1iZXJzLnhBeGlzRm9udCA/IGNzcy5udW1iZXJzLnhBeGlzRm9udCA6IGNzcy5udW1iZXJzLmZvbnQ7XG4gICAgY3R4LmZvbnQgPSB4QXhpc0ZvbnRXZWlnaHQgKyBcIiBcIiArIGZvbnRTaXplICsgXCIgXCIgKyB4QXhpc0ZvbnROYW1lO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB4TnVtVGlja3M7IGkrKykge1xuICAgICAgICBpZiAoYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzKSB7XG4gICAgICAgICAgICBjdXJyTWV0cmljID0gYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzW2ldO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgeFNjYWxlSW50ZXJ2YWwgPSAoYXhpc09wdGlvbnMueEF4aXMucmFuZ2VbMV0gLSBheGlzT3B0aW9ucy54QXhpcy5yYW5nZVswXSkgLyAoeE51bVRpY2tzIC0gMSk7IC8vIEluY3JlYXNlIGluIHggbWV0cmljcyAoZS5nIDUsIDEwLCAxNS4uLilcbiAgICAgICAgICAgIGN1cnJNZXRyaWMgPSBjc3MubnVtYmVycy54Rm9ybWF0XG4gICAgICAgICAgICAgICAgPyBjc3MubnVtYmVycy54Rm9ybWF0KGF4aXNPcHRpb25zLnhBeGlzLnJhbmdlWzBdICsgeFNjYWxlSW50ZXJ2YWwgKiBpKVxuICAgICAgICAgICAgICAgIDogKGF4aXNPcHRpb25zLnhBeGlzLnJhbmdlWzBdICsgeFNjYWxlSW50ZXJ2YWwgKiBpKS50b1N0cmluZygpO1xuICAgICAgICB9XG5cbiAgICAgICAgY3R4LnRleHRBbGlnbiA9IFwiY2VudGVyXCI7XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSBcInRvcFwiO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gY3NzLm51bWJlcnMuY29sb3VyO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgICAoYXhpc09wdGlvbnMueEF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIChpID09PSAwIHx8IGkgPT09IHhOdW1UaWNrcyAtIDEpKSB8fFxuICAgICAgICAgICAgKGF4aXNPcHRpb25zLnhBeGlzLnJlbW92ZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIGkgPiAwICYmIGkgPCB4TnVtVGlja3MgLSAxKSB8fFxuICAgICAgICAgICAgKGF4aXNPcHRpb25zLnhBeGlzLmluY2x1ZGVUaWNrcyAmJiBheGlzT3B0aW9ucy54QXhpcy5pbmNsdWRlVGlja3MuaW5kZXhPZihpKSAhPT0gLTEpIHx8XG4gICAgICAgICAgICAoIWF4aXNPcHRpb25zLnhBeGlzLmluY2x1ZGVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiAhYXhpc09wdGlvbnMueEF4aXMucmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2spXG4gICAgICAgICkge1xuICAgICAgICAgICAgaWYgKCEoYXhpc09wdGlvbnMueEF4aXMucmVtb3ZlVGlja3MgJiYgYXhpc09wdGlvbnMueEF4aXMucmVtb3ZlVGlja3MuaW5kZXhPZihpKSAhPT0gLTEpKSB7XG4gICAgICAgICAgICAgICAgaWYgKGNzcy5udW1iZXJzLnhEcmF3KSB7XG4gICAgICAgICAgICAgICAgICAgIGNzcy5udW1iZXJzLnhEcmF3KFxuICAgICAgICAgICAgICAgICAgICAgICAgY3R4LFxuICAgICAgICAgICAgICAgICAgICAgICAgeEdhcCAqIGkgKyBwYWRkaW5nLmxlZnQgKyB4QWxpZ24sXG4gICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSArIGNzcy5udW1iZXJzLnBhZGRpbmcueEF4aXMsXG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJyTWV0cmljLnRvU3RyaW5nKCksXG4gICAgICAgICAgICAgICAgICAgICAgICBpLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGN0eC5maWxsVGV4dChcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJNZXRyaWMudG9TdHJpbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHhHYXAgKiBpICsgcGFkZGluZy5sZWZ0ICsgeEFsaWduLFxuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20gKyBjc3MubnVtYmVycy5wYWRkaW5nLnhBeGlzLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIERyYXcgeS1heGlzIGdyaWRsaW5lcyBhbmQgbWV0cmljc1xuICAgIGNvbnN0IHlBeGlzRm9udFdlaWdodCA9IGNzcy5udW1iZXJzLnlBeGlzV2VpZ2h0ID8gY3NzLm51bWJlcnMueUF4aXNXZWlnaHQgOiBcIm5vcm1hbFwiO1xuICAgIGNvbnN0IHlBeGlzRm9udE5hbWUgPSBjc3MubnVtYmVycy55QXhpc0ZvbnQgPyBjc3MubnVtYmVycy55QXhpc0ZvbnQgOiBjc3MubnVtYmVycy5mb250O1xuICAgIGN0eC5mb250ID0geUF4aXNGb250V2VpZ2h0ICsgXCIgXCIgKyBmb250U2l6ZSArIFwiIFwiICsgeUF4aXNGb250TmFtZTtcbiAgICBjdHgudGV4dEFsaWduID0gXCJyaWdodFwiO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSBcIm1pZGRsZVwiO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB5TnVtVGlja3M7IGkrKykge1xuICAgICAgICBjb25zdCB5UG9zaXRpb24gPSBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIHlHYXAgKiBpIC0geUJvdHRvbU9mZnNldDtcblxuICAgICAgICBpZiAoYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzKSB7XG4gICAgICAgICAgICBjdXJyTWV0cmljID0gYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzW2ldO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgeVNjYWxlSW50ZXJ2YWwgPSAoYXhpc09wdGlvbnMueUF4aXMucmFuZ2VbMV0gLSBheGlzT3B0aW9ucy55QXhpcy5yYW5nZVswXSkgLyAoeU51bVRpY2tzIC0gMSk7IC8vIEluY3JlYXNlIGluIHkgbWV0cmljc1xuICAgICAgICAgICAgY3Vyck1ldHJpYyA9IGNzcy5udW1iZXJzLnlGb3JtYXRcbiAgICAgICAgICAgICAgICA/IGNzcy5udW1iZXJzLnlGb3JtYXQoYXhpc09wdGlvbnMueUF4aXMucmFuZ2VbMF0gKyB5U2NhbGVJbnRlcnZhbCAqIGkpXG4gICAgICAgICAgICAgICAgOiAoYXhpc09wdGlvbnMueUF4aXMucmFuZ2VbMF0gKyB5U2NhbGVJbnRlcnZhbCAqIGkpLnRvU3RyaW5nKCk7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGNzcy5udW1iZXJzLmNvbG91cjtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgICAoYXhpc09wdGlvbnMueUF4aXMuaW5jbHVkZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIChpID09PSAwIHx8IGkgPT09IHlOdW1UaWNrcyAtIDEpKSB8fFxuICAgICAgICAgICAgKGF4aXNPcHRpb25zLnlBeGlzLnJlbW92ZU9ubHlGaXJzdEFuZExhc3RUaWNrICYmIGkgPiAwICYmIGkgPCB5TnVtVGlja3MgLSAxKSB8fFxuICAgICAgICAgICAgKGF4aXNPcHRpb25zLnlBeGlzLmluY2x1ZGVUaWNrcyAmJiBheGlzT3B0aW9ucy55QXhpcy5pbmNsdWRlVGlja3MuaW5kZXhPZihpKSAhPT0gLTEpIHx8XG4gICAgICAgICAgICAoIWF4aXNPcHRpb25zLnlBeGlzLmluY2x1ZGVPbmx5Rmlyc3RBbmRMYXN0VGljayAmJiAhYXhpc09wdGlvbnMueUF4aXMucmVtb3ZlT25seUZpcnN0QW5kTGFzdFRpY2spXG4gICAgICAgICkge1xuICAgICAgICAgICAgaWYgKCEoYXhpc09wdGlvbnMueUF4aXMucmVtb3ZlVGlja3MgJiYgYXhpc09wdGlvbnMueUF4aXMucmVtb3ZlVGlja3MuaW5kZXhPZihpKSAhPT0gLTEpKSB7XG4gICAgICAgICAgICAgICAgaWYgKGNzcy5udW1iZXJzLnlEcmF3KSB7XG4gICAgICAgICAgICAgICAgICAgIGNzcy5udW1iZXJzLnlEcmF3KFxuICAgICAgICAgICAgICAgICAgICAgICAgY3R4LFxuICAgICAgICAgICAgICAgICAgICAgICAgcGFkZGluZy5sZWZ0IC0gY3NzLm51bWJlcnMucGFkZGluZy55QXhpcyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHlQb3NpdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJNZXRyaWMudG9TdHJpbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGksXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmZpbGxUZXh0KGN1cnJNZXRyaWMudG9TdHJpbmcoKSwgcGFkZGluZy5sZWZ0IC0gY3NzLm51bWJlcnMucGFkZGluZy55QXhpcywgeVBvc2l0aW9uKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8qKlxuICogZHJhd1hBeGlzOiBkcmF3cyB0aGUgZ3JhcGgncyB4IGFuZCB5IGF4ZXNcbiAqIEBwYXJhbSBjdHggdXNlZCB0byBkcmF3IG9uIGNhbnZhc1xuICogQHBhcmFtIHdpZHRoIHdpZHRoIG9mIHRoZSBjYW52YXNcbiAqIEBwYXJhbSBoZWlnaHQgaGVpZ2h0IG9mIHRoZSBjYW52YXNcbiAqIEBwYXJhbSBjc3MgYXhpc0NzcyB1c2VkIHRvIGRyYXcgdGhlIGF4ZXNcbiAqIEBwYXJhbSBwYWRkaW5nIHBhZGRpbmcgdXNlZCBpbiBheGVzIGxlbmd0aCBhbmQgcG9zaXRpb25cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRyYXdYQXhpcyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGhlaWdodDogbnVtYmVyLFxuICAgIGNzczogSUF4aXNDc3MsXG4gICAgcGFkZGluZzogSVBhZGRpbmcsXG4pOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gY3NzLmF4aXNMaW5lQ29sb3VyO1xuICAgIGN0eC5saW5lV2lkdGggPSBjc3MuYXhpc0xpbmVXaWR0aDtcblxuICAgIC8vIERyYXdpbmcgdGhlIHggYXhpc1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHBhZGRpbmcubGVmdCwgaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20pO1xuICAgIGN0eC5saW5lVG8od2lkdGggLSBwYWRkaW5nLnJpZ2h0LCBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LnJlc3RvcmUoKTtcbn1cbi8qKlxuICogZHJhd1lBeGlzOiBkcmF3cyB0aGUgZ3JhcGgncyB4IGFuZCB5IGF4ZXNcbiAqIEBwYXJhbSBjdHggdXNlZCB0byBkcmF3IG9uIGNhbnZhc1xuICogQHBhcmFtIHdpZHRoIHdpZHRoIG9mIHRoZSBjYW52YXNcbiAqIEBwYXJhbSBoZWlnaHQgaGVpZ2h0IG9mIHRoZSBjYW52YXNcbiAqIEBwYXJhbSBjc3MgYXhpc0NzcyB1c2VkIHRvIGRyYXcgdGhlIGF4ZXNcbiAqIEBwYXJhbSBwYWRkaW5nIHBhZGRpbmcgdXNlZCBpbiBheGVzIGxlbmd0aCBhbmQgcG9zaXRpb25cbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gZHJhd1lBeGlzKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHdpZHRoOiBudW1iZXIsXG4gICAgaGVpZ2h0OiBudW1iZXIsXG4gICAgY3NzOiBJQXhpc0NzcyxcbiAgICBwYWRkaW5nOiBJUGFkZGluZyxcbik6IHZvaWQge1xuICAgIGN0eC5zYXZlKCk7XG5cbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjc3MuYXhpc0xpbmVDb2xvdXI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IGNzcy5heGlzTGluZVdpZHRoO1xuXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8ocGFkZGluZy5sZWZ0LCBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSk7XG4gICAgY3R4LmxpbmVUbyhwYWRkaW5nLmxlZnQsIHBhZGRpbmcudG9wKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xufVxuXG4vKipcbiAqIGRyYXdUaXRsZXM6IERyYXdzIGluIHRoZSBncmFwaCdzIG1haW4gdGl0bGUgYW5kIGF4aXMgbGFiZWxzXG4gKiBAcGFyYW0ge0NhbnZhc1JlbmRlcmluZ0NvbnRleHQyRH0gY3R4OiBVc2VkIHRvIGRyYXcgb24gY2FudmFzXG4gKiBAcGFyYW0ge251bWJlcn0gd2lkdGg6IGNhbnZhcyB3aWR0aFxuICogQHBhcmFtIHtudW1iZXJ9IGhlaWdodDogY2FudmFzIGhlaWdodFxuICogQHBhcmFtIHtJUGFkZGluZ30gcGFkZGluZzogcGFkZGluZyBvcHRpb25zXG4gKiBAcGFyYW0ge0lUaXRsZUNzc30gcGFkZGluZzogc3R5bGluZyBvcHRpb25zIGZvciB0aGUgZ3JhcGgncyB0aXRsZVxuICogQHBhcmFtIHtJQXhpc0Nzc30gY3NzOiBzdHlsaW5nIGZvciB0aGUgeCBhbmQgeSBheGlzXG4gKiBAcGFyYW0ge3N0cmluZ30gdGl0bGVUZXh0OiB0aXRsZSBvZiB0aGUgZ3JhcGhcbiAqIEBwYXJhbSB7c3RyaW5nfSB4VGV4dDogeCBheGlzIGxhYmVsXG4gKiBAcGFyYW0ge3N0cmluZ30geVRleHQ6IHkgYXhpcyBsYWJlbFxuICovXG5leHBvcnQgZnVuY3Rpb24gZHJhd1RpdGxlcyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGhlaWdodDogbnVtYmVyLFxuICAgIHBhZGRpbmc6IElQYWRkaW5nLFxuICAgIHRpdGxlOiBJVGl0bGVDc3MsXG4gICAgY3NzOiBJQXhpc0NzcyxcbiAgICB0aXRsZVRleHQ6IHN0cmluZyxcbiAgICB4VGV4dDogc3RyaW5nLFxuICAgIHlUZXh0OiBzdHJpbmcsXG4pOiB2b2lkIHtcbiAgICBsZXQgZm9udFNpemU7XG4gICAgbGV0IHRpdGxlQWxpZ246IG51bWJlcjtcbiAgICBsZXQgeExhYmVsQWxpZ246IG51bWJlcjtcbiAgICBsZXQgeExhYmVsVmVydGljYWxBbGlnbjogbnVtYmVyO1xuICAgIGxldCB5TGFiZWxBbGlnbjogbnVtYmVyO1xuICAgIGxldCB5TGFiZWxIb3Jpem9udGFsQWxpZ246IG51bWJlcjtcblxuICAgIGlmICh0aXRsZVRleHQpIHtcbiAgICAgICAgY29uc3QgdGl0bGVTaXplID0gaXNOdW1iZXIodGl0bGUuc2l6ZSkgPyB0aXRsZS5zaXplLnRvU3RyaW5nKCkgKyBcInB4XCIgOiB0aXRsZS5zaXplO1xuXG4gICAgICAgIHN3aXRjaCAodGl0bGUudGV4dEFsaWduKSB7XG4gICAgICAgICAgICBjYXNlIFwiY2VudGVyXCI6XG4gICAgICAgICAgICAgICAgdGl0bGVBbGlnbiA9IHdpZHRoIC8gMjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJsZWZ0XCI6XG4gICAgICAgICAgICAgICAgdGl0bGVBbGlnbiA9IHBhZGRpbmcubGVmdDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJyaWdodFwiOlxuICAgICAgICAgICAgICAgIHRpdGxlQWxpZ24gPSB3aWR0aCAtIHBhZGRpbmcucmlnaHQ7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBEcmF3IHRpdGxlXG4gICAgICAgIGN0eC5mb250ID0gdGl0bGUud2VpZ2h0ICsgXCIgXCIgKyB0aXRsZVNpemUgKyBcIiBcIiArIHRpdGxlLmZvbnQ7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSB0aXRsZS5jb2xvdXI7XG4gICAgICAgIGlmICh0aXRsZS50ZXh0QWxpZ24pIHtcbiAgICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSB0aXRsZS50ZXh0QWxpZ24gYXMgQ2FudmFzVGV4dEFsaWduO1xuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KHRpdGxlVGV4dCwgdGl0bGVBbGlnbiwgcGFkZGluZy50b3AgLyAyKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN0eC5maWxsVGV4dCh0aXRsZVRleHQsIHRpdGxlLnhQb3MsIHRpdGxlLnlQb3MpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHhUZXh0IHx8IHlUZXh0KSB7XG4gICAgICAgIGZvbnRTaXplID0gaXNOdW1iZXIoY3NzLnRpdGxlLnNpemUpID8gY3NzLnRpdGxlLnNpemUudG9TdHJpbmcoKSArIFwicHhcIiA6IGNzcy50aXRsZS5zaXplO1xuICAgIH1cblxuICAgIGlmICh4VGV4dCkge1xuICAgICAgICBzd2l0Y2ggKGNzcy50aXRsZS54TGFiZWxUZXh0QWxpZ24pIHtcbiAgICAgICAgICAgIGNhc2UgXCJjZW50ZXJcIjpcbiAgICAgICAgICAgICAgICB4TGFiZWxBbGlnbiA9IHBhZGRpbmcubGVmdCArICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8gMjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJsZWZ0XCI6XG4gICAgICAgICAgICAgICAgeExhYmVsQWxpZ24gPSBwYWRkaW5nLmxlZnQ7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwicmlnaHRcIjpcbiAgICAgICAgICAgICAgICB4TGFiZWxBbGlnbiA9IHdpZHRoIC0gcGFkZGluZy5yaWdodDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXRjaCAoY3NzLnRpdGxlLnhMYWJlbFRleHRWZXJ0aWNhbEFsaWduKSB7XG4gICAgICAgICAgICBjYXNlIFwiY2VudGVyXCI6XG4gICAgICAgICAgICAgICAgeExhYmVsVmVydGljYWxBbGlnbiA9IChoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSArIGNzcy5udW1iZXJzLnBhZGRpbmcueEF4aXMpIC8gMjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJsZWZ0XCI6XG4gICAgICAgICAgICAgICAgeExhYmVsVmVydGljYWxBbGlnbiA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tICsgY3NzLm51bWJlcnMucGFkZGluZy54QXhpcztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJyaWdodFwiOlxuICAgICAgICAgICAgICAgIHhMYWJlbFZlcnRpY2FsQWxpZ24gPSBoZWlnaHQgLSBwYXJzZUludChmb250U2l6ZSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBEcmF3IHgtbGFiZWxcbiAgICAgICAgY3R4LmZvbnQgPSBjc3MudGl0bGUud2VpZ2h0ICsgXCIgXCIgKyBmb250U2l6ZSArIFwiIFwiICsgY3NzLnRpdGxlLmZvbnQ7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBjc3MudGl0bGUuY29sb3VyO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gY3NzLnRpdGxlLnhMYWJlbFRleHRBbGlnbiBhcyBDYW52YXNUZXh0QWxpZ247XG4gICAgICAgIGN0eC5maWxsVGV4dCh4VGV4dCwgeExhYmVsQWxpZ24sIHhMYWJlbFZlcnRpY2FsQWxpZ24pO1xuICAgIH1cblxuICAgIGlmICh5VGV4dCkge1xuICAgICAgICBzd2l0Y2ggKGNzcy50aXRsZS55TGFiZWxUZXh0QWxpZ24pIHtcbiAgICAgICAgICAgIGNhc2UgXCJjZW50ZXJcIjpcbiAgICAgICAgICAgICAgICB5TGFiZWxBbGlnbiA9IGhlaWdodCAvIDI7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwibGVmdFwiOlxuICAgICAgICAgICAgICAgIHlMYWJlbEFsaWduID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b207XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwicmlnaHRcIjpcbiAgICAgICAgICAgICAgICB5TGFiZWxBbGlnbiA9IHBhZGRpbmcudG9wO1xuICAgICAgICB9XG5cbiAgICAgICAgc3dpdGNoIChjc3MudGl0bGUueUxhYmVsVGV4dEhvcml6b250YWxBbGlnbikge1xuICAgICAgICAgICAgY2FzZSBcImNlbnRlclwiOlxuICAgICAgICAgICAgICAgIHlMYWJlbEhvcml6b250YWxBbGlnbiA9IChwYWRkaW5nLmxlZnQgLSBjc3MubnVtYmVycy5wYWRkaW5nLnlBeGlzKSAvIDI7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwibGVmdFwiOlxuICAgICAgICAgICAgICAgIHlMYWJlbEhvcml6b250YWxBbGlnbiA9IGNzcy5udW1iZXJzLnBhZGRpbmcueUF4aXMgLyAyO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcInJpZ2h0XCI6XG4gICAgICAgICAgICAgICAgeUxhYmVsSG9yaXpvbnRhbEFsaWduID0gcGFkZGluZy5sZWZ0IC0gY3NzLm51bWJlcnMucGFkZGluZy55QXhpcztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIERyYXcgeS1sYWJlbFxuICAgICAgICBjdHguZm9udCA9IGNzcy50aXRsZS53ZWlnaHQgKyBcIiBcIiArIGZvbnRTaXplICsgXCIgXCIgKyBjc3MudGl0bGUuZm9udDtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGNzcy50aXRsZS5jb2xvdXI7XG5cbiAgICAgICAgaWYgKGNzcy50aXRsZS5yb3RhdGVZTGFiZWwpIHtcbiAgICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgICBjdHgudHJhbnNsYXRlKHlMYWJlbEhvcml6b250YWxBbGlnbiwgeUxhYmVsQWxpZ24pO1xuICAgICAgICAgICAgY3R4LnJvdGF0ZSgoTWF0aC5QSSAqIDMpIC8gMik7XG4gICAgICAgICAgICBjdHgudGV4dEFsaWduID0gY3NzLnRpdGxlLnlMYWJlbFRleHRBbGlnbiBhcyBDYW52YXNUZXh0QWxpZ247XG4gICAgICAgICAgICBjdHguZmlsbFRleHQoeVRleHQsIDAsIDApO1xuICAgICAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSBjc3MudGl0bGUueUxhYmVsVGV4dEFsaWduIGFzIENhbnZhc1RleHRBbGlnbjtcbiAgICAgICAgICAgIGN0eC5maWxsVGV4dCh5VGV4dCwgKHBhZGRpbmcubGVmdCAtIGNzcy5udW1iZXJzLnBhZGRpbmcueUF4aXMpIC8gMiwgaGVpZ2h0IC8gMik7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8qKlxuICogYWRkQ29vcmRUb1BvaW50OiBBdHRhY2hlcyB0aGUgcGl4ZWwgY29vcmRhaW50ZXMgb250byBlYWNoIFBvaW50IG9iamVjdFxuICogQHBhcmFtIHtQb2ludH0gcDogY3VycmVudCBwb2ludCBiZWluZyBoYW5kbGVkXG4gKiBAcGFyYW0ge251bWJlcn0geDogeCBjb29yZGluYXRlIG9mIHRoZSBwb2ludCdzIHVwcGVyIGxlZnQgY29ybmVyXG4gKiBAcGFyYW0ge251bWJlcn0geTogeSBjb29yZGluYXRlIG9mIHRoZSBwb2ludCdzIHVwcGVyIGxlZnQgY29ybmVyXG4gKiBAcGFyYW0ge251bWJlcn0gd2lkdGg6IHBvaW50J3Mgd2lkdGhcbiAqIEBwYXJhbSB7bnVtYmVyfSBoZWlnaHQ6IHBvaW50J3MgaGVpZ2h0XG4gKiBAcGFyYW0ge251bWJlcn0geFZhbE9uR3JhcGg6IHBvaW50J3MgaGVpZ2h0XG4gKiBAcGFyYW0ge251bWJlcn0geVZhbE9uR3JhcGg6IHBvaW50J3MgaGVpZ2h0XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRDb29yZFRvUG9pbnQoXG4gICAgcDogUG9pbnQsXG4gICAgcGl4ZWxSYXRpbzogbnVtYmVyLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgICB4VmFsT25HcmFwaDogbnVtYmVyLFxuICAgIHlWYWxPbkdyYXBoOiBudW1iZXIsXG4pOiB2b2lkIHtcbiAgICBwLmNvb3Jkcy54MSA9IHggLyBwaXhlbFJhdGlvO1xuICAgIHAuY29vcmRzLngyID0gKHggKyB3aWR0aCkgLyBwaXhlbFJhdGlvO1xuICAgIHAuY29vcmRzLnkxID0geSAvIHBpeGVsUmF0aW87XG4gICAgcC5jb29yZHMueTIgPSAoeSArIGhlaWdodCkgLyBwaXhlbFJhdGlvO1xuICAgIHAuY29vcmRzLnhWYWxPbkdyYXBoID0geFZhbE9uR3JhcGggLyBwaXhlbFJhdGlvO1xuICAgIHAuY29vcmRzLnlWYWxPbkdyYXBoID0geVZhbE9uR3JhcGggLyBwaXhlbFJhdGlvO1xufVxuXG4vKipcbiAqIGRyYXdEYXNoZWRMaW5lOiBkcmF3cyBhIGRhc2hlZCBsaW5lIHdoaWNoIGNhbiBiZSBob3Jpem9udGFsIG9yIHZlcnRpY2FsIG9uIHRoZSBncmFwaFxuICogQHBhcmFtIGN0eCBVc2VkIHRvIGRyYXcgb24gdGhlIGNhbnZhc1xuICogQHBhcmFtIHdpZHRoIGNhbnZhcyB3aWR0aFxuICogQHBhcmFtIGhlaWdodCBjYW52YXMgaGVpZ2h0XG4gKiBAcGFyYW0gcGFkZGluZyBwYWRkaW5nIHVzZWQgdG8gcG9zaXRpb24gdGhlIGxpbmVzIGFwcHJvcHJpYXRlbHkgaW4gdGhlIGdyYXBoXG4gKiBAcGFyYW0geCB0aGUgeCB2YWx1ZSB0aGlzIGxpbmUgcGFzc2VzIHRocm91Z2hcbiAqIEBwYXJhbSB5IHRoZSB5IHZhbHVlIHRoaXMgbGluZSBwYXNzZXMgdGhyb3VnaFxuICogQHBhcmFtIGhvcml6b250YWwgYm9vbGVhbiB2YWx1ZSB0aGF0IGRyYXdzIGEgaG9yaXpvbnRhbCBsaW5lIHdoZW4gdHJ1ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gZHJhd0Rhc2hlZExpbmUoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgICBwYWRkaW5nOiBJUGFkZGluZyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHBvaW50OiBQb2ludCxcbiAgICBjb2xvdXI6IHN0cmluZyxcbiAgICBsaW5lV2lkdGg6IG51bWJlcixcbiAgICBzaGFkb3c6IHtcbiAgICAgICAgYmx1cjogbnVtYmVyO1xuICAgICAgICBzaGFkb3dDb2xvcjogc3RyaW5nO1xuICAgICAgICBzaGFkb3dPZmZzZXRYPzogbnVtYmVyO1xuICAgICAgICBzaGFkb3dPZmZzZXRZPzogbnVtYmVyO1xuICAgIH0sXG4gICAgZGFzaExlbmd0aDogbnVtYmVyLFxuICAgIGRhc2hTcGFjZUxlbmd0aDogbnVtYmVyLFxuICAgIGhvcml6b250YWw6IGJvb2xlYW4sXG4gICAgcGl4ZWxSYXRpbzogbnVtYmVyLFxuICAgIGVuYWJsZUxpbmVIb3Zlcj86IGJvb2xlYW4sXG4pOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGlmICgoY3R4IGFzIGFueSkucGRmKSB7XG4gICAgICAgIGNvbnN0IGRvYyA9IChjdHggYXMgYW55KS5wZGY7XG4gICAgICAgIGRvYy5zZXRMaW5lRGFzaChbZGFzaExlbmd0aCwgZGFzaFNwYWNlTGVuZ3RoXSwgMCk7XG4gICAgfSBlbHNlIGlmIChjdHguc2V0TGluZURhc2gpIHtcbiAgICAgICAgY3R4LnNldExpbmVEYXNoKFtkYXNoTGVuZ3RoLCBkYXNoU3BhY2VMZW5ndGhdKTtcbiAgICB9XG5cbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvdXI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IGxpbmVXaWR0aDtcblxuICAgIGlmIChzaGFkb3cpIHtcbiAgICAgICAgY3R4LnNoYWRvd0JsdXIgPSBzaGFkb3cuYmx1cjtcbiAgICAgICAgY3R4LnNoYWRvd0NvbG9yID0gc2hhZG93LnNoYWRvd0NvbG9yO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WCA9IHNoYWRvdy5zaGFkb3dPZmZzZXRYID8gc2hhZG93LnNoYWRvd09mZnNldFggOiAwO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WSA9IHNoYWRvdy5zaGFkb3dPZmZzZXRZID8gc2hhZG93LnNoYWRvd09mZnNldFkgOiAwO1xuICAgIH1cblxuICAgIGNvbnN0IGhvdmVyTGluZVdpZHRoID0gbGluZVdpZHRoIDwgMTAgKiBwaXhlbFJhdGlvID8gMTAgKiBwaXhlbFJhdGlvIDogbGluZVdpZHRoO1xuXG4gICAgaWYgKGhvcml6b250YWwpIHtcbiAgICAgICAgY29uc3Qgc3RhcnRYID0gcGFkZGluZy5sZWZ0O1xuICAgICAgICBjb25zdCBlbmRYID0gd2lkdGggLSBwYWRkaW5nLnJpZ2h0O1xuICAgICAgICBjdHgubW92ZVRvKHN0YXJ0WCwgTWF0aC5yb3VuZCh5KSk7XG4gICAgICAgIGN0eC5saW5lVG8oZW5kWCwgTWF0aC5yb3VuZCh5KSk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICBpZiAoZW5hYmxlTGluZUhvdmVyKSB7XG4gICAgICAgICAgICBhZGRDb29yZFRvUG9pbnQoXG4gICAgICAgICAgICAgICAgcG9pbnQsXG4gICAgICAgICAgICAgICAgcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICBzdGFydFgsXG4gICAgICAgICAgICAgICAgeSAtIGhvdmVyTGluZVdpZHRoIC8gMixcbiAgICAgICAgICAgICAgICB3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQsXG4gICAgICAgICAgICAgICAgaG92ZXJMaW5lV2lkdGgsXG4gICAgICAgICAgICAgICAgeCxcbiAgICAgICAgICAgICAgICB5LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHN0YXJ0WSA9IHBhZGRpbmcudG9wO1xuICAgICAgICBjb25zdCBlbmRZID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b207XG4gICAgICAgIGN0eC5tb3ZlVG8oTWF0aC5yb3VuZCh4KSwgc3RhcnRZKTtcbiAgICAgICAgY3R4LmxpbmVUbyhNYXRoLnJvdW5kKHgpLCBlbmRZKTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIGlmIChlbmFibGVMaW5lSG92ZXIpIHtcbiAgICAgICAgICAgIGFkZENvb3JkVG9Qb2ludChcbiAgICAgICAgICAgICAgICBwb2ludCxcbiAgICAgICAgICAgICAgICBwaXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgIHggLSBob3ZlckxpbmVXaWR0aCAvIDIsXG4gICAgICAgICAgICAgICAgc3RhcnRZLFxuICAgICAgICAgICAgICAgIGhvdmVyTGluZVdpZHRoLFxuICAgICAgICAgICAgICAgIGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20sXG4gICAgICAgICAgICAgICAgeCxcbiAgICAgICAgICAgICAgICB5LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlmICgoY3R4IGFzIGFueSkucGRmKSB7XG4gICAgICAgIGNvbnN0IGRvYyA9IChjdHggYXMgYW55KS5wZGY7XG4gICAgICAgIGRvYy5zZXRMaW5lRGFzaChbXSwgMCk7XG4gICAgfSBlbHNlIGlmIChjdHguc2V0TGluZURhc2gpIHtcbiAgICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICB9XG5cbiAgICBjdHgucmVzdG9yZSgpO1xufVxuXG4vKipcbiAqIGNyZWF0ZUludGVycG9sYW50OiByZXR1cm5zIGEgZnVuY3Rpb24gdXNlZCB0byBpbnRlcnBvbGF0ZSB2YWx1ZXMgZm9yIHNtb290aCBjdXJ2ZWQgZ3JhcGggY29uc3RydWN0aW9uXG4gKiBAcGFyYW0ge1BvaW50W119IHBvaW50czogVGhlIGFycmF5IG9mIHBvaW50cyBmb3IgY3JlYXRpbmcgdGhlIHBvaW50cyBpbi1iZXR3ZWVuIGVhY2ggYWN0dWFsIGdyYXBoIHBvaW50XG4gKi9cbmZ1bmN0aW9uIGNyZWF0ZUludGVycG9sYW50KHBvaW50czogUG9pbnRbXSk6ICh4PzogbnVtYmVyKSA9PiBudW1iZXIge1xuICAgIGlmIChwb2ludHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICByZXR1cm4gMDtcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBpZiAocG9pbnRzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIHBvaW50c1swXS55O1xuICAgICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IGRlbHRhWHMgPSBbXSxcbiAgICAgICAgZGVsdGFZcyA9IFtdLFxuICAgICAgICBzbG9wZXMgPSBbXTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBkZWx0YVhzW2ldID0gcG9pbnRzW2kgKyAxXS54IC0gcG9pbnRzW2ldLng7XG4gICAgICAgIGRlbHRhWXNbaV0gPSBwb2ludHNbaSArIDFdLnkgLSBwb2ludHNbaV0ueTtcbiAgICAgICAgc2xvcGVzW2ldID0gZGVsdGFZc1tpXSAvIGRlbHRhWHNbaV07XG4gICAgfVxuXG4gICAgY29uc3QgYzFzID0gW3Nsb3Blc1swXV0sXG4gICAgICAgIGMyczogbnVtYmVyW10gPSBbXSxcbiAgICAgICAgYzNzOiBudW1iZXJbXSA9IFtdO1xuXG4gICAgLy8gRGVnIDEgY29lZmZpY2llbnRzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkZWx0YVhzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBtID0gc2xvcGVzW2ldO1xuICAgICAgICBjb25zdCBtTmV4dCA9IHNsb3Blc1tpICsgMV07XG5cbiAgICAgICAgaWYgKG0gKiBtTmV4dCA8IDApIHtcbiAgICAgICAgICAgIGMxcy5wdXNoKDApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgZHggPSBkZWx0YVhzW2ldO1xuICAgICAgICAgICAgY29uc3QgZHhOZXh0ID0gZGVsdGFYc1tpICsgMV07XG4gICAgICAgICAgICBjb25zdCBjb21tb24gPSBkeCArIGR4TmV4dDtcblxuICAgICAgICAgICAgYzFzLnB1c2goKDMgKiBjb21tb24pIC8gKChjb21tb24gKyBkeE5leHQpIC8gbSArIChjb21tb24gKyBkeCkgLyBtTmV4dCkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGMxcy5wdXNoKHNsb3Blc1tzbG9wZXMubGVuZ3RoIC0gMV0pO1xuXG4gICAgLy8gRGVnIDIgYW5kIDMgY29lZmZpY2llbnRzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjMXMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICAgIGNvbnN0IG0gPSBzbG9wZXNbaV07XG4gICAgICAgIGNvbnN0IGMxID0gYzFzW2ldO1xuXG4gICAgICAgIGNvbnN0IGNvbW1vbiA9IGMxICsgYzFzW2kgKyAxXSAtIDIgKiBtO1xuICAgICAgICBjMnMucHVzaCgobSAtIGMxIC0gY29tbW9uKSAvIGRlbHRhWHNbaV0pO1xuICAgICAgICBjM3MucHVzaChjb21tb24gLyAoZGVsdGFYc1tpXSAqIGRlbHRhWHNbaV0pKTtcbiAgICB9XG5cbiAgICAvLyBJbnRlcnBvbGFudCBmdW5jdGlvblxuICAgIHJldHVybiBmdW5jdGlvbiAoeDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgbGV0IGxlbmd0aCA9IHBvaW50cy5sZW5ndGggLSAxO1xuICAgICAgICBpZiAoeCA9PT0gcG9pbnRzW2xlbmd0aF0ueCkge1xuICAgICAgICAgICAgcmV0dXJuIHBvaW50c1tsZW5ndGhdLnk7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgbG93ID0gMCxcbiAgICAgICAgICAgIG1pZCxcbiAgICAgICAgICAgIGhpZ2ggPSBjM3MubGVuZ3RoIC0gMTtcbiAgICAgICAgd2hpbGUgKGxvdyA8PSBoaWdoKSB7XG4gICAgICAgICAgICBtaWQgPSBNYXRoLmZsb29yKDAuNSAqIChsb3cgKyBoaWdoKSk7XG4gICAgICAgICAgICBjb25zdCB4SGVyZSA9IHBvaW50c1ttaWRdLng7XG4gICAgICAgICAgICBpZiAoeEhlcmUgPCB4KSB7XG4gICAgICAgICAgICAgICAgbG93ID0gbWlkICsgMTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoeEhlcmUgPiB4KSB7XG4gICAgICAgICAgICAgICAgaGlnaCA9IG1pZCAtIDE7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiBwb2ludHNbbWlkXS55O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbGVuZ3RoID0gTWF0aC5tYXgoMCwgaGlnaCk7XG5cbiAgICAgICAgY29uc3QgZGlmZiA9IHggLSBwb2ludHNbbGVuZ3RoXS54O1xuICAgICAgICBjb25zdCBkaWZmU3EgPSBkaWZmICogZGlmZjtcblxuICAgICAgICByZXR1cm4gcG9pbnRzW2xlbmd0aF0ueSArIGMxc1tsZW5ndGhdICogZGlmZiArIGMyc1tsZW5ndGhdICogZGlmZlNxICsgYzNzW2xlbmd0aF0gKiBkaWZmICogZGlmZlNxO1xuICAgIH07XG59XG5cbi8qKlxuICogZHJhd0xpbmU6IERyYXdzIGRhdGEgcG9pbnRzIGFuZCBjb25uZWN0aW5nIGxpbmVzIGZvciB0aGUgY3VycmVudCBsaW5lIGJlaW5nIHBhc3NlZCBpblxuICogQHBhcmFtIHtDYW52YXNSZW5kZXJpbmdDb250ZXh0MkR9IGN0eDogVXNlZCB0byBkcmF3IG9uIGNhbnZhc1xuICogQHBhcmFtIHtudW1iZXJ9IHdpZHRoOiBjYW52YXMgd2lkdGhcbiAqIEBwYXJhbSB7bnVtYmVyfSBoZWlnaHQ6IGNhbnZhcyBoZWlnaHRcbiAqIEBwYXJhbSB7UG9pbnRbXX0gcG9pbnRzOiBBcnJheSBzdG9yaW5nIGVhY2ggcG9pbnQgb24gdGhlIGxpbmVcbiAqIEBwYXJhbSB7SVBhZGRpbmd9IHBhZGRpbmc6IHBhZGRpbmcgb3B0aW9uc1xuICogQHBhcmFtIHtJTGluZX0gY3VyclNlcmllczogY3VycmVudCBsaW5lIGJlaW5nIGRyYXduXG4gKiBAcGFyYW0ge251bWJlcn0geFRpY2tzOiBudW1iZXIgb2YgdGlja3MgYWxvbmcgdGhlIHgtYXhpc1xuICogQHBhcmFtIHtudW1iZXJbXX0geFJhbmdlOiBSYW5nZSBvZiB4LWF4aXMgdmFsdWVzXG4gKiBAcGFyYW0ge251bWJlcltdfSB5UmFuZ2U6IHJhbmdlIG9mIHktYXhpcyB2YWx1ZXNcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gaGFzQmFyczogd2hldGhlciB0aGUgZ3JhcGggaGFzIGJhcnNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRyYXdMaW5lKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHdpZHRoOiBudW1iZXIsXG4gICAgaGVpZ2h0OiBudW1iZXIsXG4gICAgcG9pbnRzOiBQb2ludFtdLFxuICAgIHBhZGRpbmc6IElQYWRkaW5nLFxuICAgIGN1cnJTZXJpZXM6IElMaW5lLFxuICAgIHhUaWNrczogbnVtYmVyLFxuICAgIHlUaWNrczogbnVtYmVyLFxuICAgIHhSYW5nZTogbnVtYmVyW10sXG4gICAgeVJhbmdlOiBudW1iZXJbXSxcbiAgICBwaXhlbFJhdGlvOiBudW1iZXIsXG4gICAgaGFzQmFyczogYm9vbGVhbixcbiAgICBvZmZzZXQ/OiB7XG4gICAgICAgIHk/OiBcImJvdGhcIiB8IFwidG9wXCIgfCBcImJvdHRvbVwiO1xuICAgICAgICB4PzogXCJib3RoXCIgfCBcImxlZnRcIiB8IFwicmlnaHRcIjtcbiAgICB9LFxuKTogdm9pZCB7XG4gICAgY3R4LnNhdmUoKTtcblxuICAgIGNvbnN0IG51bVBvaW50cyA9IHBvaW50cy5sZW5ndGg7XG4gICAgaWYgKCFudW1Qb2ludHMpIHJldHVybjtcblxuICAgIGNvbnN0IHhJbnRlcnZhbCA9IGhhc0JhcnMgPyAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0KSAvIHhUaWNrcyA6IDA7IC8vIHBpeGVscyBiZXR3ZWVuIGVhY2ggeCB0aWNrXG4gICAgbGV0IHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tKSAvICh5VGlja3MgLSAxKTtcblxuICAgIGNvbnN0IHhHYXAgPSB4UmFuZ2VcbiAgICAgICAgPyAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0IC0geEludGVydmFsKSAvICh4UmFuZ2VbMV0gLSB4UmFuZ2VbMF0pXG4gICAgICAgIDogKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCAtIHhJbnRlcnZhbCkgLyAoeFRpY2tzIC0gMSk7IC8vIHBpeGVscyBwZXIgZWFjaCAxIG1ldHJpY1xuXG4gICAgY29uc3QgeEFsaWduID0gaGFzQmFycyA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzIC8gMiA6IDA7IC8vIERyYXdzIHBvaW50cyBhY2NvcmRpbmcgdG8geC1heGlzIGFsaWdubWVudCBmb3IgYmFyIGdyYXBoc1xuICAgIGNvbnN0IHhPZmZzZXQgPSB4UmFuZ2UgPyB4UmFuZ2VbMF0gKiB4R2FwIDogMDsgLy8gZmluZHMgdGhlIG9mZnNldCBhbW91bnQgaW4gcGl4ZWxzIGZyb20gMCAodXNlZCBmb3Igd2hlbiByYW5nZSBtaW4gaXNuJ3QgMClcblxuICAgIGxldCBjdXJyWCwgY3VyclksIHhNaWQsIHlNaWQsIHgxQ29udHJvbCwgeDJDb250cm9sLCBuZXh0WCwgbmV4dFk7IC8vIHVzZWQgZm9yIGRyYXdpbmcgY3VydmVzXG5cbiAgICBjb25zdCBib3R0b21PZlRoZUdyYXBoID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b207XG5cbiAgICBjb25zdCBoYWxmR2FwVmFsID0geUludGVydmFsIC8gMjsgLy8gbnVtYmVyIG9mIHBpeGVscyBmb3IgaGFsZiBhIGdhcCBzcGFjZSBiZXR3ZWVuIHR3byB0aWNrc1xuICAgIGNvbnN0IHlCb3R0b21PZmZzZXQgPSBvZmZzZXQgJiYgb2Zmc2V0LnkgJiYgKG9mZnNldC55ID09PSBcImJvdGhcIiB8fCBvZmZzZXQueSA9PT0gXCJib3R0b21cIikgPyBoYWxmR2FwVmFsIDogMDtcbiAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICBjb25zdCB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5UmFuZ2VbMV0gLSB5UmFuZ2VbMF0pO1xuICAgIHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tIC0gKHlCb3R0b21PZmZzZXQgKyB5VG9wT2Zmc2V0KSkgLyAoeVRpY2tzIC0gMSk7XG4gICAgY29uc3QgeU9mZnNldCA9IHlSYW5nZSA/IHlSYW5nZVswXSAqIHlHYXAgOiAwOyAvLyBmaW5kcyB0aGUgb2Zmc2V0IGFtb3VudCBpbiBwaXhlbHMgZnJvbSAwICh1c2VkIGZvciB3aGVuIHJhbmdlIG1pbiBpc24ndCAwKVxuXG4gICAgY3R4LmZpbGxTdHlsZSA9IGN1cnJTZXJpZXMuY3NzLmZpbGxDb2xvdXIgfHwgY3VyclNlcmllcy5jc3MuY29sb3VyIHx8IFwidHJhbnNwYXJlbnRcIjtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjdXJyU2VyaWVzLmNzcy5jb2xvdXI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IGN1cnJTZXJpZXMuY3NzLndpZHRoO1xuICAgIGN0eC5saW5lQ2FwID0gY3VyclNlcmllcy5jc3MubGluZUNhcDtcblxuICAgIGlmIChjdXJyU2VyaWVzLmNzcy5zaGFkb3cpIHtcbiAgICAgICAgY3R4LnNoYWRvd0JsdXIgPSBjdXJyU2VyaWVzLmNzcy5zaGFkb3cuYmx1cjtcbiAgICAgICAgY3R4LnNoYWRvd0NvbG9yID0gY3VyclNlcmllcy5jc3Muc2hhZG93LnNoYWRvd0NvbG9yO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WCA9IGN1cnJTZXJpZXMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRYID8gY3VyclNlcmllcy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFggOiAwO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WSA9IGN1cnJTZXJpZXMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRZID8gY3VyclNlcmllcy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFkgOiAwO1xuICAgIH1cblxuICAgIGlmIChjdXJyU2VyaWVzLmNzcy5saW5lSm9pbikge1xuICAgICAgICBjdHgubGluZUpvaW4gPSBjdXJyU2VyaWVzLmNzcy5saW5lSm9pbjtcbiAgICB9XG5cbiAgICBjb25zdCBwYXRoID0gbmV3IFBhdGgyRCgpO1xuXG4gICAgaWYgKCFjdXJyU2VyaWVzLnNtb290aCkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG51bVBvaW50czsgaSsrKSB7XG4gICAgICAgICAgICBjdXJyWCA9IHBhZGRpbmcubGVmdCArIHBvaW50c1tpXS54ICogeEdhcCArIHhBbGlnbiAtIHhPZmZzZXQ7XG4gICAgICAgICAgICBjdXJyWSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzW2ldLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQ7XG5cbiAgICAgICAgICAgIGlmIChpID09PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKGN1cnJTZXJpZXMuZmlsbCkge1xuICAgICAgICAgICAgICAgICAgICBwYXRoLm1vdmVUbyhjdXJyWCwgYm90dG9tT2ZUaGVHcmFwaCk7XG4gICAgICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKGN1cnJYLCBjdXJyWSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgcGF0aC5tb3ZlVG8oY3VyclgsIGN1cnJZKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChpICE9PSBudW1Qb2ludHMgLSAxKSB7XG4gICAgICAgICAgICAgICAgLy8gUHJldmVudHMgaW5kZXggb3V0IG9mIHJhbmdlIHdoZW4gZHJhd2luZyBsaW5lXG4gICAgICAgICAgICAgICAgbmV4dFggPSBwYWRkaW5nLmxlZnQgKyBwb2ludHNbaSArIDFdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgICAgICAgICBuZXh0WSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzW2kgKyAxXS55ICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0O1xuXG4gICAgICAgICAgICAgICAgaWYgKCFjdXJyU2VyaWVzLmN1cnZlZCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBEcmF3IHN0cmFpZ2h0IGxpbmUgY29ubmVjdGluZyBkb3RzXG4gICAgICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKG5leHRYLCBuZXh0WSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gRHJhdyBjdXJ2ZWQgbGluZSBjb25uZWN0aW5nIGRvdHNcbiAgICAgICAgICAgICAgICAgICAgeE1pZCA9IChjdXJyWCArIG5leHRYKSAvIDI7XG4gICAgICAgICAgICAgICAgICAgIHlNaWQgPSAoY3VyclkgKyBuZXh0WSkgLyAyO1xuICAgICAgICAgICAgICAgICAgICB4MUNvbnRyb2wgPSAoeE1pZCArIGN1cnJYKSAvIDI7IC8vIENvbnRyb2wgcG9pbnQgZm9yIGZpcnN0IGhhbGYgb2YgY3VydmVcbiAgICAgICAgICAgICAgICAgICAgeDJDb250cm9sID0gKHhNaWQgKyBuZXh0WCkgLyAyOyAvLyBDb250cm9sIHBvaW50IGZvciBzZWNvbmQgaGFsZiBvZiBjdXJ2ZVxuXG4gICAgICAgICAgICAgICAgICAgIHBhdGgucXVhZHJhdGljQ3VydmVUbyh4MUNvbnRyb2wsIGN1cnJZLCB4TWlkLCB5TWlkKTtcbiAgICAgICAgICAgICAgICAgICAgcGF0aC5xdWFkcmF0aWNDdXJ2ZVRvKHgyQ29udHJvbCwgbmV4dFksIG5leHRYLCBuZXh0WSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoY3VyclNlcmllcy5maWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKGN1cnJYLCBib3R0b21PZlRoZUdyYXBoKTtcbiAgICAgICAgICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9XG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLmNzcy5maWxsQ29sb3VyICE9PSB1bmRlZmluZWQgPyBjdXJyU2VyaWVzLmNzcy5maWxsQ29sb3VyIDogY3VyclNlcmllcy5jc3MuY29sb3VyO1xuICAgICAgICAgICAgICAgICAgICBjdHguZmlsbChwYXRoKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBjdHguc3Ryb2tlKHBhdGgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAgIGN1cnJYID0gcGFkZGluZy5sZWZ0ICsgcG9pbnRzWzBdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgY3VyclkgPSBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIHBvaW50c1swXS55ICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0O1xuXG4gICAgICAgIGlmIChjdXJyU2VyaWVzLmZpbGwpIHtcbiAgICAgICAgICAgIHBhdGgubW92ZVRvKGN1cnJYLCBib3R0b21PZlRoZUdyYXBoKTtcbiAgICAgICAgICAgIHBhdGgubGluZVRvKGN1cnJYLCBjdXJyWSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwYXRoLm1vdmVUbyhjdXJyWCwgY3VyclkpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgeFZhbHVlcyA9IHBvaW50cy5tYXAoZnVuY3Rpb24gKHBvaW50OiBQb2ludCkge1xuICAgICAgICAgICAgcmV0dXJuIHBvaW50Lng7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxldCB4VmFsdWUsIHlWYWx1ZTtcblxuICAgICAgICBjb25zdCBjdXJ2ZWRMaW5lID0gY3JlYXRlSW50ZXJwb2xhbnQocG9pbnRzKTtcbiAgICAgICAgZm9yIChsZXQgcG9pbnQgPSAwOyBwb2ludCA8IHBvaW50cy5sZW5ndGggLSAxOyBwb2ludCsrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBzcGxpbmUgPSAwOyBzcGxpbmUgPD0gMTY7IHNwbGluZSsrKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc3RlcCA9ICh4VmFsdWVzW3BvaW50ICsgMV0gLSB4VmFsdWVzW3BvaW50XSkgKiAoc3BsaW5lIC8gMTYpICsgeFZhbHVlc1twb2ludF07XG4gICAgICAgICAgICAgICAgeFZhbHVlID0gcGFkZGluZy5sZWZ0ICsgc3RlcCAqIHhHYXAgKyB4QWxpZ24gLSB4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIHlWYWx1ZSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gY3VydmVkTGluZShzdGVwKSAqIHlHYXAgKyB5T2Zmc2V0IC0geUJvdHRvbU9mZnNldDtcbiAgICAgICAgICAgICAgICBwYXRoLmxpbmVUbyh4VmFsdWUsIHlWYWx1ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3VyclNlcmllcy5maWxsKSB7XG4gICAgICAgICAgICBwYXRoLmxpbmVUbyhwYWRkaW5nLmxlZnQgKyBwb2ludHNbcG9pbnRzLmxlbmd0aCAtIDFdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldCwgYm90dG9tT2ZUaGVHcmFwaCk7XG4gICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gY3VyclNlcmllcy5jc3MuZmlsbENvbG91ciAhPT0gdW5kZWZpbmVkID8gY3VyclNlcmllcy5jc3MuZmlsbENvbG91ciA6IGN1cnJTZXJpZXMuY3NzLmNvbG91cjtcbiAgICAgICAgICAgIGN0eC5maWxsKHBhdGgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY3R4LnN0cm9rZShwYXRoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIChjdHguY2FudmFzIGFzIEN1c3RvbUhUTUxDYW52YXNFbGVtZW50KS5wYXRoTGlzdC5wdXNoKHBhdGgpO1xuXG4gICAgY3R4LnJlc3RvcmUoKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRyYXdQb2ludHMoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgICBwb2ludHM6IFBvaW50W10sXG4gICAgcGFkZGluZzogSVBhZGRpbmcsXG4gICAgY3VyclNlcmllczogSUxpbmUsXG4gICAgeFRpY2tzOiBudW1iZXIsXG4gICAgeVRpY2tzOiBudW1iZXIsXG4gICAgeFJhbmdlOiBudW1iZXJbXSxcbiAgICB5UmFuZ2U6IG51bWJlcltdLFxuICAgIHBpeGVsUmF0aW86IG51bWJlcixcbiAgICBoYXNCYXJzOiBib29sZWFuLFxuICAgIG9mZnNldD86IHtcbiAgICAgICAgeT86IFwiYm90aFwiIHwgXCJ0b3BcIiB8IFwiYm90dG9tXCI7XG4gICAgICAgIHg/OiBcImJvdGhcIiB8IFwibGVmdFwiIHwgXCJyaWdodFwiO1xuICAgIH0sXG4pOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGNvbnN0IG51bVBvaW50cyA9IHBvaW50cy5sZW5ndGg7XG4gICAgaWYgKCFudW1Qb2ludHMpIHJldHVybjtcblxuICAgIGNvbnN0IHBvaW50Q2VudGVyID0gY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUgLyAyO1xuXG4gICAgY29uc3QgeEludGVydmFsID0gaGFzQmFycyA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzIDogMDsgLy8gcGl4ZWxzIGJldHdlZW4gZWFjaCB4IHRpY2tcbiAgICBsZXQgeUludGVydmFsID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20pIC8gKHlUaWNrcyAtIDEpO1xuXG4gICAgY29uc3QgeEdhcCA9IHhSYW5nZVxuICAgICAgICA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQgLSB4SW50ZXJ2YWwpIC8gKHhSYW5nZVsxXSAtIHhSYW5nZVswXSlcbiAgICAgICAgOiAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0IC0geEludGVydmFsKSAvICh4VGlja3MgLSAxKTsgLy8gcGl4ZWxzIHBlciBlYWNoIDEgbWV0cmljXG5cbiAgICBjb25zdCB4QWxpZ24gPSBoYXNCYXJzID8gKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCkgLyB4VGlja3MgLyAyIDogMDsgLy8gRHJhd3MgcG9pbnRzIGFjY29yZGluZyB0byB4LWF4aXMgYWxpZ25tZW50IGZvciBiYXIgZ3JhcGhzXG4gICAgY29uc3QgeE9mZnNldCA9IHhSYW5nZSA/IHhSYW5nZVswXSAqIHhHYXAgOiAwOyAvLyBmaW5kcyB0aGUgb2Zmc2V0IGFtb3VudCBpbiBwaXhlbHMgZnJvbSAwICh1c2VkIGZvciB3aGVuIHJhbmdlIG1pbiBpc24ndCAwKVxuXG4gICAgbGV0IGN1cnJYLCBjdXJyWTsgLy8gdXNlZCBmb3IgZHJhd2luZyBjdXJ2ZXNcblxuICAgIGNvbnN0IGhhbGZHYXBWYWwgPSB5SW50ZXJ2YWwgLyAyOyAvLyBudW1iZXIgb2YgcGl4ZWxzIGZvciBoYWxmIGEgZ2FwIHNwYWNlIGJldHdlZW4gdHdvIHRpY2tzXG4gICAgY29uc3QgeUJvdHRvbU9mZnNldCA9IG9mZnNldCAmJiBvZmZzZXQueSAmJiAob2Zmc2V0LnkgPT09IFwiYm90aFwiIHx8IG9mZnNldC55ID09PSBcImJvdHRvbVwiKSA/IGhhbGZHYXBWYWwgOiAwO1xuICAgIGNvbnN0IHlUb3BPZmZzZXQgPSBvZmZzZXQgJiYgb2Zmc2V0LnkgJiYgKG9mZnNldC55ID09PSBcImJvdGhcIiB8fCBvZmZzZXQueSA9PT0gXCJ0b3BcIikgPyBoYWxmR2FwVmFsIDogMDtcblxuICAgIGNvbnN0IHlHYXAgPSAoaGVpZ2h0IC0gcGFkZGluZy50b3AgLSBwYWRkaW5nLmJvdHRvbSAtICh5Qm90dG9tT2Zmc2V0ICsgeVRvcE9mZnNldCkpIC8gKHlSYW5nZVsxXSAtIHlSYW5nZVswXSk7XG4gICAgeUludGVydmFsID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5VGlja3MgLSAxKTtcbiAgICBjb25zdCB5T2Zmc2V0ID0geVJhbmdlID8geVJhbmdlWzBdICogeUdhcCA6IDA7IC8vIGZpbmRzIHRoZSBvZmZzZXQgYW1vdW50IGluIHBpeGVscyBmcm9tIDAgKHVzZWQgZm9yIHdoZW4gcmFuZ2UgbWluIGlzbid0IDApXG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG51bVBvaW50czsgaSsrKSB7XG4gICAgICAgIGN1cnJYID0gcGFkZGluZy5sZWZ0ICsgcG9pbnRzW2ldLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgY3VyclkgPSBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIHBvaW50c1tpXS55ICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0O1xuXG4gICAgICAgIGlmIChwb2ludHNbaV0uZHJhd0NhbGxiYWNrKSB7XG4gICAgICAgICAgICBwb2ludHNbaV0uZHJhd0NhbGxiYWNrKGN0eCwgY3VyclgsIGN1cnJZLCAwLCAwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIERyYXcgcG9pbnRzXG4gICAgICAgIGlmICghY3VyclNlcmllcy5jc3MucG9pbnRzLnNob3dQb2ludHMgfHwgY3VyclNlcmllcy5jc3MucG9pbnRzLnNob3dQb2ludHMuaW5kZXhPZihpKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIGlmIChjdXJyU2VyaWVzLmNzcy5wb2ludHMuc3R5bGUgPT0gXCJjaXJjbGVcIikge1xuICAgICAgICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgICAgICAgIGN0eC5hcmMoY3VyclgsIGN1cnJZLCBjdXJyU2VyaWVzLmNzcy5wb2ludHMuc2l6ZSwgMCwgMiAqIE1hdGguUEkpO1xuXG4gICAgICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGN1cnJTZXJpZXMuY3NzLnBvaW50cy5jb2xvdXI7XG4gICAgICAgICAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgICAgICAgICBjdHgubGluZVdpZHRoID0gMiAqIHBpeGVsUmF0aW87XG4gICAgICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gXCJibGFja1wiO1xuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICAgICAgICAgICAgYWRkQ29vcmRUb1BvaW50KFxuICAgICAgICAgICAgICAgICAgICBwb2ludHNbaV0sXG4gICAgICAgICAgICAgICAgICAgIHBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgICAgIGN1cnJYIC0gY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUsXG4gICAgICAgICAgICAgICAgICAgIGN1cnJZIC0gY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUsXG4gICAgICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMuY3NzLnBvaW50cy5zaXplICogMixcbiAgICAgICAgICAgICAgICAgICAgY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUgKiAyLFxuICAgICAgICAgICAgICAgICAgICBjdXJyWCxcbiAgICAgICAgICAgICAgICAgICAgY3VyclksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY3R4LmZpbGxSZWN0KFxuICAgICAgICAgICAgICAgICAgICBjdXJyWCAtIHBvaW50Q2VudGVyLFxuICAgICAgICAgICAgICAgICAgICBjdXJyWSAtIHBvaW50Q2VudGVyLFxuICAgICAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLmNzcy5wb2ludHMuc2l6ZSxcbiAgICAgICAgICAgICAgICAgICAgY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBhZGRDb29yZFRvUG9pbnQoXG4gICAgICAgICAgICAgICAgICAgIHBvaW50c1tpXSxcbiAgICAgICAgICAgICAgICAgICAgcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgY3VyclggLSBwb2ludENlbnRlcixcbiAgICAgICAgICAgICAgICAgICAgY3VyclkgLSBwb2ludENlbnRlcixcbiAgICAgICAgICAgICAgICAgICAgY3VyclNlcmllcy5jc3MucG9pbnRzLnNpemUsXG4gICAgICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMuY3NzLnBvaW50cy5zaXplLFxuICAgICAgICAgICAgICAgICAgICBjdXJyWCxcbiAgICAgICAgICAgICAgICAgICAgY3VyclksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGN0eC5yZXN0b3JlKCk7XG59XG5cbi8qKlxuICogZHJhd0JhcnM6IERyYXdzIHRoZSBjdXJyZW50IHNlcmllcyBvZiBiYXJzXG4gKiBAcGFyYW0ge0NhbnZhc1JlbmRlcmluZ0NvbnRleHQyRH0gY3R4OiBVc2VkIHRvIGRyYXcgb24gY2FudmFzXG4gKiBAcGFyYW0ge251bWJlcn0gd2lkdGg6IGNhbnZhcyB3aWR0aFxuICogQHBhcmFtIHtudW1iZXJ9IGhlaWdodDogY2FudmFzIGhlaWdodFxuICogQHBhcmFtIHtJQmFyfSBiYXJzOiBjdXJyZW50IGJhcnMgYmVpbmcgZHJhd25cbiAqIEBwYXJhbSB7SVBhZGRpbmd9IHBhZGRpbmc6IHBhZGRpbmcgb3B0aW9uc1xuICogQHBhcmFtIHtudW1iZXJ9IG51bUJhclNldHM6IG51bWJlciBvZiBzZXJpZXMgb24gdGhlIGdyYXBoIHRoYXQgYXJlIGJhcnNcbiAqIEBwYXJhbSB7bnVtYmVyW119IHhSYW5nZTogUmFuZ2Ugb2YgeC1heGlzIHZhbHVlc1xuICogQHBhcmFtIHtudW1iZXJbXX0geVJhbmdlOiByYW5nZSBvZiB5LWF4aXMgdmFsdWVzXG4gKiBAcGFyYW0ge251bWJlcn0geFRpY2tzOiBudW1iZXIgb2YgdGlja3MgYWxvbmcgdGhlIHgtYXhpc1xuICogQHBhcmFtIHtudW1iZXJ9IGN1cnJCYXI6IGN1cnJlbnQgYmFyIHNlcmllcyBiZWluZyBkcmF3biBvbiB0aGUgZ3JhcGggKG9mIG51bUJhclNldHMpXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkcmF3QmFycyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGhlaWdodDogbnVtYmVyLFxuICAgIGJhcnM6IElCYXIsXG4gICAgcGFkZGluZzogSVBhZGRpbmcsXG4gICAgbnVtQmFyU2V0czogbnVtYmVyLFxuICAgIHhSYW5nZTogbnVtYmVyW10sXG4gICAgeVJhbmdlOiBudW1iZXJbXSxcbiAgICB4VGlja3M6IG51bWJlcixcbiAgICB5VGlja3M6IG51bWJlcixcbiAgICBwaXhlbFJhdGlvOiBudW1iZXIsXG4gICAgY3VyckJhcjogbnVtYmVyLFxuICAgIG9mZnNldD86IHtcbiAgICAgICAgeD86IFwibGVmdFwiIHwgXCJyaWdodFwiIHwgXCJib3RoXCI7XG4gICAgICAgIHk/OiBcInRvcFwiIHwgXCJib3R0b21cIiB8IFwiYm90aFwiO1xuICAgIH0sXG4pOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuXG4gICAgbGV0IGJhcldpZHRoLCBiYXJTdGFydCwgYmFyQ2VudGVyO1xuICAgIGNvbnN0IG51bUJhcnMgPSBiYXJzLnBvaW50cy5sZW5ndGg7IC8vIG51bWJlciBvZiBiYXJzIGluIGN1cnJlbnQgZGF0YSBzZXRcblxuICAgIGNvbnN0IHhJbnRlcnZhbCA9ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzOyAvLyBwaXhlbHMgYmV0d2VlbiBlYWNoIHggdGlja1xuICAgIGxldCB5SW50ZXJ2YWwgPSAoaGVpZ2h0IC0gcGFkZGluZy50b3AgLSBwYWRkaW5nLmJvdHRvbSkgLyAoeVRpY2tzIC0gMSk7IC8vIHBpeGVscyBiZXR3ZWVuIGVhY2ggeSB0aWNrXG5cbiAgICBjb25zdCB4R2FwID0geFJhbmdlXG4gICAgICAgID8gKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCAtIHhJbnRlcnZhbCkgLyAoeFJhbmdlWzFdIC0geFJhbmdlWzBdKVxuICAgICAgICA6ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQgLSB4SW50ZXJ2YWwpIC8gKHhUaWNrcyAtIDEpOyAvLyBwaXhlbHMgcGVyIGVhY2ggMSBtZXRyaWNcblxuICAgIGNvbnN0IHhBbGlnbiA9ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzIC8gMjtcbiAgICBjb25zdCB4T2Zmc2V0ID0geFJhbmdlID8geFJhbmdlWzBdICogeEdhcCA6IDA7IC8vIGZpbmRzIHRoZSBvZmZzZXQgYW1vdW50IGluIHBpeGVscyBmcm9tIDAgKHVzZWQgZm9yIHdoZW4gcmFuZ2UgbWluIGlzbid0IDApXG5cbiAgICBjb25zdCBoYWxmR2FwVmFsID0geUludGVydmFsIC8gMjsgLy8gbnVtYmVyIG9mIHBpeGVscyBmb3IgaGFsZiBhIGdhcCBzcGFjZSBiZXR3ZWVuIHR3byB0aWNrc1xuICAgIGNvbnN0IHlCb3R0b21PZmZzZXQgPSBvZmZzZXQgJiYgb2Zmc2V0LnkgJiYgKG9mZnNldC55ID09PSBcImJvdGhcIiB8fCBvZmZzZXQueSA9PT0gXCJib3R0b21cIikgPyBoYWxmR2FwVmFsIDogMDtcbiAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICBjb25zdCB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5UmFuZ2VbMV0gLSB5UmFuZ2VbMF0pO1xuICAgIHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tIC0gKHlCb3R0b21PZmZzZXQgKyB5VG9wT2Zmc2V0KSkgLyAoeVRpY2tzIC0gMSk7XG5cbiAgICBjb25zdCB5WmVyb1ZhbCA9IC15UmFuZ2VbMF0gPCAwID8gMCA6IC15UmFuZ2VbMF07IC8vIGZpbmRzIHRoZSBzdGFydGluZyB2YWx1ZSBvZiB0aGUgZ3JhcGggKHdoZXJlIHkgPSAwKVxuXG4gICAgaWYgKGJhcnMuY3NzLndpZHRoIDw9IDEpIHtcbiAgICAgICAgaWYgKCFiYXJzLmNzcy5qdXN0aWZ5IHx8IGJhcnMuY3NzLmp1c3RpZnkgPT09IFwibm9uZVwiKSB7XG4gICAgICAgICAgICBiYXJXaWR0aCA9IGJhcnMuY3NzLndpZHRoICogeEludGVydmFsO1xuICAgICAgICAgICAgYmFyQ2VudGVyID0gYmFyV2lkdGggLyAyO1xuICAgICAgICAgICAgYmFyU3RhcnQgPSBiYXJDZW50ZXI7XG4gICAgICAgIH0gZWxzZSBpZiAoYmFycy5jc3MuanVzdGlmeSA9PT0gXCJzcGFjZVwiKSB7XG4gICAgICAgICAgICBiYXJXaWR0aCA9IChiYXJzLmNzcy53aWR0aCAqIHhJbnRlcnZhbCkgLyBudW1CYXJTZXRzO1xuICAgICAgICAgICAgY29uc3QgYmFyTWFyZ2luID0gKHhJbnRlcnZhbCAvIG51bUJhclNldHMgLSBiYXJXaWR0aCkgLyAyO1xuICAgICAgICAgICAgYmFyU3RhcnQgPSAoeEludGVydmFsIC8gbnVtQmFyU2V0cykgKiBjdXJyQmFyICsgYmFyTWFyZ2luO1xuICAgICAgICAgICAgYmFyQ2VudGVyID0geEludGVydmFsIC8gMjtcbiAgICAgICAgfSBlbHNlIGlmIChiYXJzLmNzcy5qdXN0aWZ5ID09PSBcInJpZ2h0XCIpIHtcbiAgICAgICAgICAgIGJhcldpZHRoID0gKGJhcnMuY3NzLndpZHRoICogeEludGVydmFsKSAvIG51bUJhclNldHM7XG4gICAgICAgICAgICBiYXJTdGFydCA9IGJhcldpZHRoICogY3VyckJhcjtcbiAgICAgICAgICAgIGJhckNlbnRlciA9IHhJbnRlcnZhbCAvIDIgLSAoeEludGVydmFsIC0gYmFyV2lkdGggKiBudW1CYXJTZXRzKTtcbiAgICAgICAgfSBlbHNlIGlmIChiYXJzLmNzcy5qdXN0aWZ5ID09PSBcImxlZnRcIikge1xuICAgICAgICAgICAgYmFyV2lkdGggPSAoYmFycy5jc3Mud2lkdGggKiB4SW50ZXJ2YWwpIC8gbnVtQmFyU2V0cztcbiAgICAgICAgICAgIGJhclN0YXJ0ID0gYmFyV2lkdGggKiBjdXJyQmFyO1xuICAgICAgICAgICAgYmFyQ2VudGVyID0geEludGVydmFsIC8gMjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGJhcldpZHRoID0gKGJhcnMuY3NzLndpZHRoICogeEludGVydmFsKSAvIG51bUJhclNldHM7XG4gICAgICAgICAgICBiYXJTdGFydCA9IGJhcldpZHRoICogY3VyckJhcjtcbiAgICAgICAgICAgIGJhckNlbnRlciA9IChiYXJXaWR0aCAvIDIpICogbnVtQmFyU2V0cztcbiAgICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAgIGJhcldpZHRoID0gYmFycy5jc3Mud2lkdGggKiB4SW50ZXJ2YWw7XG4gICAgICAgIGJhckNlbnRlciA9IGJhcldpZHRoIC8gMjtcbiAgICAgICAgYmFyU3RhcnQgPSBiYXJDZW50ZXI7XG4gICAgfVxuXG4gICAgaWYgKCFiYXJzLmNzcy5pbmRpdmlkdWFsQ29sb3Vycykge1xuICAgICAgICBpZiAoYmFycy5jc3MuZmlsbENvbG91cikgY3R4LmZpbGxTdHlsZSA9IGJhcnMuY3NzLmZpbGxDb2xvdXI7XG4gICAgfVxuXG4gICAgaWYgKGJhcnMuY3NzLm91dGxpbmVXaWR0aCkge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBiYXJzLmNzcy5vdXRsaW5lQ29sb3VyO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gYmFycy5jc3Mub3V0bGluZVdpZHRoO1xuICAgIH1cblxuICAgIGlmIChiYXJzLmNzcy5zaGFkb3cpIHtcbiAgICAgICAgY3R4LnNoYWRvd0JsdXIgPSBiYXJzLmNzcy5zaGFkb3cuYmx1cjtcbiAgICAgICAgY3R4LnNoYWRvd0NvbG9yID0gYmFycy5jc3Muc2hhZG93LnNoYWRvd0NvbG9yO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WCA9IGJhcnMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRYID8gYmFycy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFggOiAwO1xuICAgICAgICBjdHguc2hhZG93T2Zmc2V0WSA9IGJhcnMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRZID8gYmFycy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFkgOiAwO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbnVtQmFyczsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGJhclN0YXJ0WCA9IHBhZGRpbmcubGVmdCArIGJhcnMucG9pbnRzW2ldLnggKiB4R2FwICsgeEFsaWduIC0gYmFyQ2VudGVyICsgYmFyU3RhcnQ7XG4gICAgICAgIGNvbnN0IGJhclN0YXJ0WSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gKGJhcnMucG9pbnRzW2ldLnkgKyB5WmVyb1ZhbCkgKiB5R2FwIC0geUJvdHRvbU9mZnNldDtcbiAgICAgICAgY29uc3QgYmFySGVpZ2h0ID0gYmFycy5wb2ludHNbaV0ueSAqIHlHYXA7XG5cbiAgICAgICAgaWYgKGJhcnMuY3NzLmluZGl2aWR1YWxXaWR0aHMgJiYgYmFycy5jc3MuaW5kaXZpZHVhbFdpZHRoc1tpXSkge1xuICAgICAgICAgICAgYmFyV2lkdGggPSBiYXJzLmNzcy5pbmRpdmlkdWFsV2lkdGhzW2ldICogeEludGVydmFsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJhcnMuY3NzLmluZGl2aWR1YWxDb2xvdXJzKSB7XG4gICAgICAgICAgICBpZiAoYmFycy5jc3MuaW5kaXZpZHVhbENvbG91cnNbaV0pIHtcbiAgICAgICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gYmFycy5jc3MuaW5kaXZpZHVhbENvbG91cnNbaV07XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGJhcnMuY3NzLmZpbGxDb2xvdXIpIHtcbiAgICAgICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gYmFycy5jc3MuZmlsbENvbG91cjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGN0eC5maWxsUmVjdChiYXJTdGFydFgsIGJhclN0YXJ0WSwgYmFyV2lkdGgsIGJhckhlaWdodCk7XG5cbiAgICAgICAgaWYgKGJhcnMuY3NzLm91dGxpbmVXaWR0aCkge1xuICAgICAgICAgICAgY3R4LnN0cm9rZVJlY3QoYmFyU3RhcnRYIC0geE9mZnNldCwgYmFyU3RhcnRZLCBiYXJXaWR0aCwgYmFySGVpZ2h0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGFkZENvb3JkVG9Qb2ludChcbiAgICAgICAgICAgIGJhcnMucG9pbnRzW2ldLFxuICAgICAgICAgICAgcGl4ZWxSYXRpbyxcbiAgICAgICAgICAgIGJhclN0YXJ0WCAtIHhPZmZzZXQsXG4gICAgICAgICAgICBiYXJTdGFydFksXG4gICAgICAgICAgICBiYXJXaWR0aCxcbiAgICAgICAgICAgIGJhcnMucG9pbnRzW2ldLnkgKiB5R2FwLFxuICAgICAgICAgICAgYmFyU3RhcnRYLFxuICAgICAgICAgICAgYmFyU3RhcnRZLFxuICAgICAgICApO1xuXG4gICAgICAgIGlmIChiYXJzLnBvaW50c1tpXS5kcmF3Q2FsbGJhY2spIHtcbiAgICAgICAgICAgIGJhcnMucG9pbnRzW2ldLmRyYXdDYWxsYmFjayhjdHgsIGJhclN0YXJ0WCAtIHhPZmZzZXQsIGJhclN0YXJ0WSwgYmFyV2lkdGgsIGJhcnMucG9pbnRzW2ldLnkgKiB5R2FwKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGN0eC5yZXN0b3JlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaWxsUGFydHNPdXRzaWRlR3JhcGgoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgaGVpZ2h0OiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBwYWRkaW5nOiBJUGFkZGluZyxcbiAgICBmaWxsT3V0c2lkZVk6IGJvb2xlYW4sXG4gICAgZmlsbE91dHNpZGVYOiBib29sZWFuLFxuKTogdm9pZCB7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IFwid2hpdGVcIjtcbiAgICBpZiAoZmlsbE91dHNpZGVYKSB7XG4gICAgICAgIGN0eC5tb3ZlVG8oMCwgaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20pO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20sIHdpZHRoLCBwYWRkaW5nLmJvdHRvbSk7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgfVxuICAgIGlmIChmaWxsT3V0c2lkZVkpIHtcbiAgICAgICAgY3R4Lm1vdmVUbygwLCAwKTtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHBhZGRpbmcubGVmdCwgaGVpZ2h0KTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUxpbmVQYXRoKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHdpZHRoOiBudW1iZXIsXG4gICAgaGVpZ2h0OiBudW1iZXIsXG4gICAgcG9pbnRzOiBQb2ludFtdLFxuICAgIHBhZGRpbmc6IElQYWRkaW5nLFxuICAgIGN1cnJTZXJpZXM6IElMaW5lLFxuICAgIHhUaWNrczogbnVtYmVyLFxuICAgIHlUaWNrczogbnVtYmVyLFxuICAgIHhSYW5nZTogbnVtYmVyW10sXG4gICAgeVJhbmdlOiBudW1iZXJbXSxcbiAgICBwaXhlbFJhdGlvOiBudW1iZXIsXG4gICAgaGFzQmFyczogYm9vbGVhbixcbiAgICBvZmZzZXQ/OiB7XG4gICAgICAgIHk/OiBcImJvdGhcIiB8IFwidG9wXCIgfCBcImJvdHRvbVwiO1xuICAgICAgICB4PzogXCJib3RoXCIgfCBcImxlZnRcIiB8IFwicmlnaHRcIjtcbiAgICB9LFxuKTogdm9pZCB7XG4gICAgY3R4LnNhdmUoKTtcblxuICAgIGNvbnN0IG51bVBvaW50cyA9IHBvaW50cy5sZW5ndGg7XG4gICAgaWYgKCFudW1Qb2ludHMpIHJldHVybjtcblxuICAgIGNvbnN0IHhJbnRlcnZhbCA9IGhhc0JhcnMgPyAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0KSAvIHhUaWNrcyA6IDA7IC8vIHBpeGVscyBiZXR3ZWVuIGVhY2ggeCB0aWNrXG4gICAgbGV0IHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tKSAvICh5VGlja3MgLSAxKTtcblxuICAgIGNvbnN0IHhHYXAgPSB4UmFuZ2VcbiAgICAgICAgPyAod2lkdGggLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0IC0geEludGVydmFsKSAvICh4UmFuZ2VbMV0gLSB4UmFuZ2VbMF0pXG4gICAgICAgIDogKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCAtIHhJbnRlcnZhbCkgLyAoeFRpY2tzIC0gMSk7IC8vIHBpeGVscyBwZXIgZWFjaCAxIG1ldHJpY1xuXG4gICAgY29uc3QgeEFsaWduID0gaGFzQmFycyA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzIC8gMiA6IDA7IC8vIERyYXdzIHBvaW50cyBhY2NvcmRpbmcgdG8geC1heGlzIGFsaWdubWVudCBmb3IgYmFyIGdyYXBoc1xuICAgIGNvbnN0IHhPZmZzZXQgPSB4UmFuZ2UgPyB4UmFuZ2VbMF0gKiB4R2FwIDogMDsgLy8gZmluZHMgdGhlIG9mZnNldCBhbW91bnQgaW4gcGl4ZWxzIGZyb20gMCAodXNlZCBmb3Igd2hlbiByYW5nZSBtaW4gaXNuJ3QgMClcblxuICAgIGxldCBjdXJyWCwgY3VyclksIHhNaWQsIHlNaWQsIHgxQ29udHJvbCwgeDJDb250cm9sLCBuZXh0WCwgbmV4dFk7IC8vIHVzZWQgZm9yIGRyYXdpbmcgY3VydmVzXG5cbiAgICBjb25zdCBib3R0b21PZlRoZUdyYXBoID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b207XG5cbiAgICBjb25zdCBoYWxmR2FwVmFsID0geUludGVydmFsIC8gMjsgLy8gbnVtYmVyIG9mIHBpeGVscyBmb3IgaGFsZiBhIGdhcCBzcGFjZSBiZXR3ZWVuIHR3byB0aWNrc1xuICAgIGNvbnN0IHlCb3R0b21PZmZzZXQgPSBvZmZzZXQgJiYgb2Zmc2V0LnkgJiYgKG9mZnNldC55ID09PSBcImJvdGhcIiB8fCBvZmZzZXQueSA9PT0gXCJib3R0b21cIikgPyBoYWxmR2FwVmFsIDogMDtcbiAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICBjb25zdCB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5UmFuZ2VbMV0gLSB5UmFuZ2VbMF0pO1xuICAgIHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tIC0gKHlCb3R0b21PZmZzZXQgKyB5VG9wT2Zmc2V0KSkgLyAoeVRpY2tzIC0gMSk7XG4gICAgY29uc3QgeU9mZnNldCA9IHlSYW5nZSA/IHlSYW5nZVswXSAqIHlHYXAgOiAwOyAvLyBmaW5kcyB0aGUgb2Zmc2V0IGFtb3VudCBpbiBwaXhlbHMgZnJvbSAwICh1c2VkIGZvciB3aGVuIHJhbmdlIG1pbiBpc24ndCAwKVxuXG4gICAgY3R4LmZpbGxTdHlsZSA9IFwidHJhbnNwYXJlbnRcIjtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBcInRyYW5zcGFyZW50XCI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IGN1cnJTZXJpZXMuY3NzLndpZHRoO1xuXG4gICAgY29uc3Qgc3Ryb2tlV2lkdGggPSBjdXJyU2VyaWVzLmNzcy53aWR0aCArIDcgKiBkZXZpY2VQaXhlbFJhdGlvO1xuXG4gICAgaWYgKGN1cnJTZXJpZXMuY3NzLmxpbmVKb2luKSB7XG4gICAgICAgIGN0eC5saW5lSm9pbiA9IGN1cnJTZXJpZXMuY3NzLmxpbmVKb2luO1xuICAgIH1cblxuICAgIGlmIChjdXJyU2VyaWVzLmNzcy5saW5lQ2FwKSB7XG4gICAgICAgIGN0eC5saW5lQ2FwID0gY3VyclNlcmllcy5jc3MubGluZUNhcDtcbiAgICB9XG5cbiAgICBjb25zdCBwYXRoID0gbmV3IFBhdGgyRCgpO1xuXG4gICAgaWYgKCFjdXJyU2VyaWVzLnNtb290aCkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG51bVBvaW50czsgaSsrKSB7XG4gICAgICAgICAgICBjdXJyWCA9IHBhZGRpbmcubGVmdCArIHBvaW50c1tpXS54ICogeEdhcCArIHhBbGlnbiAtIHhPZmZzZXQ7XG4gICAgICAgICAgICBjdXJyWSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzW2ldLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQgLSBzdHJva2VXaWR0aCAvIDI7XG5cbiAgICAgICAgICAgIGlmIChpID09PSAwKSB7XG4gICAgICAgICAgICAgICAgcGF0aC5tb3ZlVG8oY3VyclgsIGN1cnJZKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGkgIT09IG51bVBvaW50cyAtIDEpIHtcbiAgICAgICAgICAgICAgICAvLyBQcmV2ZW50cyBpbmRleCBvdXQgb2YgcmFuZ2Ugd2hlbiBkcmF3aW5nIGxpbmVcbiAgICAgICAgICAgICAgICBuZXh0WCA9IHBhZGRpbmcubGVmdCArIHBvaW50c1tpICsgMV0ueCAqIHhHYXAgKyB4QWxpZ24gLSB4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIG5leHRZID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20gLSBwb2ludHNbaSArIDFdLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQgLSBzdHJva2VXaWR0aCAvIDI7XG5cbiAgICAgICAgICAgICAgICBpZiAoIWN1cnJTZXJpZXMuY3VydmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIERyYXcgc3RyYWlnaHQgbGluZSBjb25uZWN0aW5nIGRvdHNcbiAgICAgICAgICAgICAgICAgICAgcGF0aC5saW5lVG8obmV4dFgsIG5leHRZKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAvLyBEcmF3IGN1cnZlZCBsaW5lIGNvbm5lY3RpbmcgZG90c1xuICAgICAgICAgICAgICAgICAgICB4TWlkID0gKGN1cnJYICsgbmV4dFgpIC8gMjtcbiAgICAgICAgICAgICAgICAgICAgeU1pZCA9IChjdXJyWSArIG5leHRZKSAvIDI7XG4gICAgICAgICAgICAgICAgICAgIHgxQ29udHJvbCA9ICh4TWlkICsgY3VyclgpIC8gMjsgLy8gQ29udHJvbCBwb2ludCBmb3IgZmlyc3QgaGFsZiBvZiBjdXJ2ZVxuICAgICAgICAgICAgICAgICAgICB4MkNvbnRyb2wgPSAoeE1pZCArIG5leHRYKSAvIDI7IC8vIENvbnRyb2wgcG9pbnQgZm9yIHNlY29uZCBoYWxmIG9mIGN1cnZlXG5cbiAgICAgICAgICAgICAgICAgICAgcGF0aC5xdWFkcmF0aWNDdXJ2ZVRvKHgxQ29udHJvbCwgY3VyclksIHhNaWQsIHlNaWQpO1xuICAgICAgICAgICAgICAgICAgICBwYXRoLnF1YWRyYXRpY0N1cnZlVG8oeDJDb250cm9sLCBuZXh0WSwgbmV4dFgsIG5leHRZKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjdXJyWCA9IHBhZGRpbmcubGVmdCArIHBvaW50c1twb2ludHMubGVuZ3RoIC0gMV0ueCAqIHhHYXAgKyB4QWxpZ24gLSB4T2Zmc2V0O1xuICAgICAgICBjdXJyWSA9XG4gICAgICAgICAgICBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIHBvaW50c1twb2ludHMubGVuZ3RoIC0gMV0ueSAqIHlHYXAgKyB5T2Zmc2V0IC0geUJvdHRvbU9mZnNldCArIHN0cm9rZVdpZHRoIC8gMjtcbiAgICAgICAgcGF0aC5saW5lVG8oY3VyclgsIGN1cnJZKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gbnVtUG9pbnRzIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgICAgIGN1cnJYID0gcGFkZGluZy5sZWZ0ICsgcG9pbnRzW3BvaW50cy5sZW5ndGggLSAxXS54ICogeEdhcCArIHhBbGlnbiAtIHhPZmZzZXQ7XG4gICAgICAgICAgICBjdXJyWSA9XG4gICAgICAgICAgICAgICAgaGVpZ2h0IC1cbiAgICAgICAgICAgICAgICBwYWRkaW5nLmJvdHRvbSAtXG4gICAgICAgICAgICAgICAgcG9pbnRzW3BvaW50cy5sZW5ndGggLSAxXS55ICogeUdhcCArXG4gICAgICAgICAgICAgICAgeU9mZnNldCAtXG4gICAgICAgICAgICAgICAgeUJvdHRvbU9mZnNldCArXG4gICAgICAgICAgICAgICAgc3Ryb2tlV2lkdGggLyAyO1xuXG4gICAgICAgICAgICBpZiAoaSA9PT0gbnVtUG9pbnRzIC0gMSkge1xuICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKGN1cnJYLCBjdXJyWSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChpICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgLy8gUHJldmVudHMgaW5kZXggb3V0IG9mIHJhbmdlIHdoZW4gZHJhd2luZyBsaW5lXG4gICAgICAgICAgICAgICAgbmV4dFggPSBwYWRkaW5nLmxlZnQgKyBwb2ludHNbaSAtIDFdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgICAgICAgICBuZXh0WSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzW2kgLSAxXS55ICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0ICsgc3Ryb2tlV2lkdGggLyAyO1xuXG4gICAgICAgICAgICAgICAgaWYgKCFjdXJyU2VyaWVzLmN1cnZlZCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBEcmF3IHN0cmFpZ2h0IGxpbmUgY29ubmVjdGluZyBkb3RzXG4gICAgICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKG5leHRYLCBuZXh0WSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gRHJhdyBjdXJ2ZWQgbGluZSBjb25uZWN0aW5nIGRvdHNcbiAgICAgICAgICAgICAgICAgICAgeE1pZCA9IChjdXJyWCArIG5leHRYKSAvIDI7XG4gICAgICAgICAgICAgICAgICAgIHlNaWQgPSAoY3VyclkgKyBuZXh0WSkgLyAyO1xuICAgICAgICAgICAgICAgICAgICB4MUNvbnRyb2wgPSAoeE1pZCArIGN1cnJYKSAvIDI7IC8vIENvbnRyb2wgcG9pbnQgZm9yIGZpcnN0IGhhbGYgb2YgY3VydmVcbiAgICAgICAgICAgICAgICAgICAgeDJDb250cm9sID0gKHhNaWQgKyBuZXh0WCkgLyAyOyAvLyBDb250cm9sIHBvaW50IGZvciBzZWNvbmQgaGFsZiBvZiBjdXJ2ZVxuXG4gICAgICAgICAgICAgICAgICAgIHBhdGgucXVhZHJhdGljQ3VydmVUbyh4MUNvbnRyb2wsIGN1cnJZLCB4TWlkLCB5TWlkKTtcbiAgICAgICAgICAgICAgICAgICAgcGF0aC5xdWFkcmF0aWNDdXJ2ZVRvKHgyQ29udHJvbCwgbmV4dFksIG5leHRYLCBuZXh0WSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGxhc3RYID0gcGFkZGluZy5sZWZ0ICsgcG9pbnRzWzBdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgY29uc3QgbGFzdFkgPSBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIHBvaW50c1swXS55ICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0IC0gc3Ryb2tlV2lkdGggLyAyO1xuXG4gICAgICAgIHBhdGgubGluZVRvKGxhc3RYLCBsYXN0WSk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgY3VyclggPSBwYWRkaW5nLmxlZnQgKyBwb2ludHNbMF0ueCAqIHhHYXAgKyB4QWxpZ24gLSB4T2Zmc2V0O1xuICAgICAgICBjdXJyWSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzWzBdLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQgLSBzdHJva2VXaWR0aCAvIDI7XG5cbiAgICAgICAgcGF0aC5tb3ZlVG8oY3VyclgsIGN1cnJZKTtcblxuICAgICAgICBjb25zdCB4VmFsdWVzID0gcG9pbnRzLm1hcChmdW5jdGlvbiAocG9pbnQ6IFBvaW50KSB7XG4gICAgICAgICAgICByZXR1cm4gcG9pbnQueDtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgbGV0IHhWYWx1ZSwgeVZhbHVlO1xuXG4gICAgICAgIGNvbnN0IGN1cnZlZExpbmUgPSBjcmVhdGVJbnRlcnBvbGFudChwb2ludHMpO1xuICAgICAgICBmb3IgKGxldCBwb2ludCA9IDA7IHBvaW50IDwgcG9pbnRzLmxlbmd0aCAtIDE7IHBvaW50KyspIHtcbiAgICAgICAgICAgIGZvciAobGV0IHNwbGluZSA9IDA7IHNwbGluZSA8PSAxNjsgc3BsaW5lKyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzdGVwID0gKHhWYWx1ZXNbcG9pbnQgKyAxXSAtIHhWYWx1ZXNbcG9pbnRdKSAqIChzcGxpbmUgLyAxNikgKyB4VmFsdWVzW3BvaW50XTtcbiAgICAgICAgICAgICAgICB4VmFsdWUgPSBwYWRkaW5nLmxlZnQgKyBzdGVwICogeEdhcCArIHhBbGlnbiAtIHhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgeVZhbHVlID0gaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20gLSBjdXJ2ZWRMaW5lKHN0ZXApICogeUdhcCArIHlPZmZzZXQgLSB5Qm90dG9tT2Zmc2V0IC0gc3Ryb2tlV2lkdGggLyAyO1xuICAgICAgICAgICAgICAgIHBhdGgubGluZVRvKHhWYWx1ZSwgeVZhbHVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IHBvaW50ID0gcG9pbnRzLmxlbmd0aCAtIDE7IHBvaW50ID4gMDsgcG9pbnQtLSkge1xuICAgICAgICAgICAgZm9yIChsZXQgc3BsaW5lID0gMDsgc3BsaW5lIDw9IDE2OyBzcGxpbmUrKykge1xuICAgICAgICAgICAgICAgIGNvbnN0IHN0ZXAgPSAoeFZhbHVlc1twb2ludCArIDFdIC0geFZhbHVlc1twb2ludF0pICogKHNwbGluZSAvIDE2KSArIHhWYWx1ZXNbcG9pbnRdO1xuICAgICAgICAgICAgICAgIHhWYWx1ZSA9IHBhZGRpbmcubGVmdCArIHN0ZXAgKiB4R2FwICsgeEFsaWduIC0geE9mZnNldDtcbiAgICAgICAgICAgICAgICB5VmFsdWUgPSBoZWlnaHQgLSBwYWRkaW5nLmJvdHRvbSAtIGN1cnZlZExpbmUoc3RlcCkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQgKyBzdHJva2VXaWR0aCAvIDI7XG4gICAgICAgICAgICAgICAgcGF0aC5saW5lVG8oeFZhbHVlLCB5VmFsdWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbGFzdFggPSBwYWRkaW5nLmxlZnQgKyBwb2ludHNbMF0ueCAqIHhHYXAgKyB4QWxpZ24gLSB4T2Zmc2V0O1xuICAgICAgICBjb25zdCBsYXN0WSA9IGhlaWdodCAtIHBhZGRpbmcuYm90dG9tIC0gcG9pbnRzWzBdLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQgLSBzdHJva2VXaWR0aCAvIDI7XG5cbiAgICAgICAgcGF0aC5saW5lVG8obGFzdFgsIGxhc3RZKTtcbiAgICB9XG5cbiAgICBjdHguZmlsbChwYXRoKTtcblxuICAgIChjdHguY2FudmFzIGFzIEN1c3RvbUhUTUxDYW52YXNFbGVtZW50KS5pZVBhdGhMaXN0LnB1c2gocGF0aCk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xufVxuXG4vKipcbiAqIGRyYXdHcmFwaDogTWFpbiBmdW5jdGlvbiB0aGF0J3MgY2FsbGVkIGV2ZXJ5dGltZSB0aGUgZ3JhcGggaXMgdXBkYXRlZFxuICogQHBhcmFtIHtJR3JhcGhPcHRpb25zfSBvcHRpb25zOiBvcHRpb25zIGZvciB0aGUgZ3JhcGhcbiAqIEBwYXJhbSB7SUNzc30gY3NzOiBDU1Mvc3R5bGUgc2V0dGluZ3MgZm9yIHRoZSBncmFwaFxuICogQHBhcmFtIHtBcnJheTxJTGluZSB8IElCYXI+fSBsaW5lczogYXJyYXkgb2YgbGluZXMgYW5kL29yIGJhcnMgZm9yIHRoZSBncmFwaFxuICovXG5leHBvcnQgZnVuY3Rpb24gZHJhd0dyYXBoKFxuICAgIGNhbnZhczogQ3VzdG9tSFRNTENhbnZhc0VsZW1lbnQsXG4gICAgb3B0aW9uczogSUdyYXBoT3B0aW9ucyxcbiAgICBjc3M6IElDc3MsXG4gICAgZGF0YVNldDogKElMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lKVtdLFxuICAgIGFjY2Vzc2liaWxpdHlUYWJsZURpdj86IEhUTUxFbGVtZW50LFxuICAgIGZpbmFsRHJhd0NhbGxiYWNrPzogKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKSA9PiB2b2lkLFxuKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKTtcblxuICAgIGNvbnN0IHdpZHRoID0gY2FudmFzLndpZHRoO1xuICAgIGNvbnN0IGhlaWdodCA9IGNhbnZhcy5oZWlnaHQ7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gY3NzLmNhbnZhc0Nzcy5jb2xvdXIgfHwgXCJ0cmFuc3BhcmVudFwiO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3aWR0aCwgaGVpZ2h0KTtcblxuICAgIGNvbnN0IHRvdGFsU2V0c1RvRHJhdyA9IGRhdGFTZXQubGVuZ3RoO1xuICAgIGNvbnN0IGJhclNldHNUb0RyYXcgPSBkYXRhU2V0LmZpbHRlcihmdW5jdGlvbiAoZGF0YSkge1xuICAgICAgICByZXR1cm4gaXNCYXIoZGF0YSk7XG4gICAgfSkubGVuZ3RoO1xuICAgIGxldCBjdXJyQmFyID0gMDtcbiAgICBjb25zdCBoYXNCYXJzID0gYmFyU2V0c1RvRHJhdyA+IDAgPyB0cnVlIDogZmFsc2U7XG5cbiAgICBjb25zdCBkb0FjY2Vzc2liaWxpdHlUYWJsZSA9IHR5cGVvZiBvcHRpb25zLmFjY2Vzc2liaWxpdHlUYWJsZSA9PT0gXCJib29sZWFuXCIgPyBvcHRpb25zLmFjY2Vzc2liaWxpdHlUYWJsZSA6IHRydWU7XG5cbiAgICBjb25zdCBvZmZzZXQ6IEF4aXNPZmZzZXQgPSB7fTtcblxuICAgIGNhbnZhcy5wYXRoTGlzdCA9IFtdO1xuICAgIGlmIChpc0lFb3JPbGRFZGdlKCkpIHtcbiAgICAgICAgY2FudmFzLmllUGF0aExpc3QgPSBbXTtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5vZmZzZXQpIHtcbiAgICAgICAgb2Zmc2V0LnkgPSBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLm9mZnNldDtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5vZmZzZXQpIHtcbiAgICAgICAgb2Zmc2V0LnggPSBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLm9mZnNldDtcbiAgICB9XG5cbiAgICBpZiAoIW9wdGlvbnMucGl4ZWxSYXRpbykge1xuICAgICAgICBvcHRpb25zLnBpeGVsUmF0aW8gPSAxO1xuICAgIH1cblxuICAgIGlmIChjc3MuY2FudmFzQ3NzLmNvbG91cikge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gY3NzLmNhbnZhc0Nzcy5jb2xvdXIgfHwgXCJ3aGl0ZVwiO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgd2lkdGgsIGhlaWdodCk7XG4gICAgfVxuXG4gICAgaWYgKGNzcy5jYW52YXNDc3MuYm9yZGVyKSB7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGNzcy5jYW52YXNDc3MuYm9yZGVyLmNvbG91cjtcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IGNzcy5jYW52YXNDc3MuYm9yZGVyLndpZHRoO1xuICAgICAgICBjdHguc3Ryb2tlUmVjdCgwLCAwLCB3aWR0aCwgaGVpZ2h0KTtcbiAgICB9XG5cbiAgICBkcmF3R3JpZChjdHgsIHdpZHRoLCBoZWlnaHQsIGNzcy5heGlzQ3NzLCBjc3MuY2FudmFzQ3NzLnBhZGRpbmcsIG9wdGlvbnMuYXhpc09wdGlvbnMsIGhhc0JhcnMsIG9mZnNldCk7XG5cbiAgICBsZXQgc2hvdWxkRHJhd1hBeGlzID0gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5kcmF3QXhpc0xpbmU7XG4gICAgaWYgKHR5cGVvZiBzaG91bGREcmF3WEF4aXMgIT09IFwiYm9vbGVhblwiKSBzaG91bGREcmF3WEF4aXMgPSB0cnVlO1xuXG4gICAgbGV0IHNob3VsZERyYXdZQXhpcyA9IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuZHJhd0F4aXNMaW5lO1xuICAgIGlmICh0eXBlb2Ygc2hvdWxkRHJhd1lBeGlzICE9PSBcImJvb2xlYW5cIikgc2hvdWxkRHJhd1lBeGlzID0gdHJ1ZTtcblxuICAgIGlmIChvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmRyYXdBeGlzTGluZSB8fCBzaG91bGREcmF3WEF4aXMpIHtcbiAgICAgICAgZHJhd1hBeGlzKGN0eCwgd2lkdGgsIGhlaWdodCwgY3NzLmF4aXNDc3MsIGNzcy5jYW52YXNDc3MucGFkZGluZyk7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuZHJhd0F4aXNMaW5lIHx8IHNob3VsZERyYXdZQXhpcykge1xuICAgICAgICBkcmF3WUF4aXMoY3R4LCB3aWR0aCwgaGVpZ2h0LCBjc3MuYXhpc0NzcywgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nKTtcbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRvdGFsU2V0c1RvRHJhdzsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHNlcmllcyA9IGRhdGFTZXRbaV07XG5cbiAgICAgICAgaWYgKGlzTGluZShzZXJpZXMpKSB7XG4gICAgICAgICAgICBkcmF3TGluZShcbiAgICAgICAgICAgICAgICBjdHgsXG4gICAgICAgICAgICAgICAgd2lkdGgsXG4gICAgICAgICAgICAgICAgaGVpZ2h0LFxuICAgICAgICAgICAgICAgIHNlcmllcy5wb2ludHMsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIHNlcmllcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnRpY2tzLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5yYW5nZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zLnBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgaGFzQmFycyxcbiAgICAgICAgICAgICAgICBvZmZzZXQsXG4gICAgICAgICAgICApO1xuICAgICAgICB9IGVsc2UgaWYgKGlzRGFzaGVkTGluZShzZXJpZXMpKSB7XG4gICAgICAgICAgICAvLyBDYWxjdWxhdGluZyB0aGUgcmVsYXRpdmUgeCBhbmQgeSB2YWx1ZXMgaW4gdGhlIGdyYXBoXG4gICAgICAgICAgICBjb25zdCB4VGlja3MgPSBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLnRpY2tzO1xuICAgICAgICAgICAgY29uc3QgeVRpY2tzID0gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy50aWNrcztcbiAgICAgICAgICAgIGNvbnN0IHhSYW5nZSA9IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2U7XG4gICAgICAgICAgICBjb25zdCB5UmFuZ2UgPSBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnJhbmdlO1xuICAgICAgICAgICAgY29uc3QgcGFkZGluZyA9IGNzcy5jYW52YXNDc3MucGFkZGluZztcblxuICAgICAgICAgICAgY29uc3QgeEludGVydmFsID0gaGFzQmFycyA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQpIC8geFRpY2tzIDogMDsgLy8gcGl4ZWxzIGJldHdlZW4gZWFjaCB4IHRpY2tcbiAgICAgICAgICAgIGNvbnN0IHlJbnRlcnZhbCA9IChoZWlnaHQgLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tKSAvICh5VGlja3MgLSAxKTsgLy8gcGl4ZWxzIGJldHdlZW4gZWFjaCB5IHRpY2tcbiAgICAgICAgICAgIGNvbnN0IHhHYXAgPSB4UmFuZ2VcbiAgICAgICAgICAgICAgICA/ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQgLSB4SW50ZXJ2YWwpIC8gKHhSYW5nZVsxXSAtIHhSYW5nZVswXSlcbiAgICAgICAgICAgICAgICA6ICh3aWR0aCAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQgLSB4SW50ZXJ2YWwpIC8gKHhUaWNrcyAtIDEpOyAvLyBwaXhlbHMgcGVyIGVhY2ggMSBtZXRyaWNcbiAgICAgICAgICAgIGxldCB5R2FwID0gKGhlaWdodCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20pIC8gKHlSYW5nZVsxXSAtIHlSYW5nZVswXSk7IC8vIFBpeGVscyBiZXR3ZWVuIGVhY2ggeCB0aWNrXG4gICAgICAgICAgICBjb25zdCB4QWxpZ24gPSBoYXNCYXJzID8gKHdpZHRoIC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCkgLyB4VGlja3MgLyAyIDogMDsgLy8gRHJhd3MgcG9pbnRzIGFjY29yZGluZyB0byB4LWF4aXMgYWxpZ25tZW50IGZvciBiYXIgZ3JhcGhzXG4gICAgICAgICAgICBjb25zdCB4T2Zmc2V0ID0geFJhbmdlID8geFJhbmdlWzBdICogeEdhcCA6IDA7IC8vIGZpbmRzIHRoZSBvZmZzZXQgYW1vdW50IGluIHBpeGVscyBmcm9tIDAgKHVzZWQgZm9yIHdoZW4gcmFuZ2UgbWluIGlzbid0IDApXG5cbiAgICAgICAgICAgIGNvbnN0IGhhbGZHYXBWYWwgPSB5SW50ZXJ2YWwgLyAyOyAvLyBudW1iZXIgb2YgcGl4ZWxzIGZvciBoYWxmIGEgZ2FwIHNwYWNlIGJldHdlZW4gdHdvIHRpY2tzXG4gICAgICAgICAgICBjb25zdCB5Qm90dG9tT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwiYm90dG9tXCIpID8gaGFsZkdhcFZhbCA6IDA7XG4gICAgICAgICAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICAgICAgICAgIHlHYXAgPSAoaGVpZ2h0IC0gcGFkZGluZy50b3AgLSBwYWRkaW5nLmJvdHRvbSAtICh5Qm90dG9tT2Zmc2V0ICsgeVRvcE9mZnNldCkpIC8gKHlSYW5nZVsxXSAtIHlSYW5nZVswXSk7XG4gICAgICAgICAgICBjb25zdCB5T2Zmc2V0ID0geVJhbmdlID8geVJhbmdlWzBdICogeUdhcCA6IDA7IC8vIGZpbmRzIHRoZSBvZmZzZXQgYW1vdW50IGluIHBpeGVscyBmcm9tIDAgKHVzZWQgZm9yIHdoZW4gcmFuZ2UgbWluIGlzbid0IDApXG5cbiAgICAgICAgICAgIGNvbnN0IGN1cnJYID0gTWF0aC5yb3VuZChwYWRkaW5nLmxlZnQgKyBzZXJpZXMucG9pbnRzWzBdLnggKiB4R2FwICsgeEFsaWduIC0geE9mZnNldCk7XG4gICAgICAgICAgICBjb25zdCBjdXJyWSA9IE1hdGgucm91bmQoaGVpZ2h0IC0gcGFkZGluZy5ib3R0b20gLSBzZXJpZXMucG9pbnRzWzBdLnkgKiB5R2FwICsgeU9mZnNldCAtIHlCb3R0b21PZmZzZXQpO1xuXG4gICAgICAgICAgICBkcmF3RGFzaGVkTGluZShcbiAgICAgICAgICAgICAgICBjdHgsXG4gICAgICAgICAgICAgICAgd2lkdGgsXG4gICAgICAgICAgICAgICAgaGVpZ2h0LFxuICAgICAgICAgICAgICAgIGNzcy5jYW52YXNDc3MucGFkZGluZyxcbiAgICAgICAgICAgICAgICBjdXJyWCxcbiAgICAgICAgICAgICAgICBjdXJyWSxcbiAgICAgICAgICAgICAgICBzZXJpZXMucG9pbnRzWzBdLFxuICAgICAgICAgICAgICAgIHNlcmllcy5jc3MuY29sb3VyLFxuICAgICAgICAgICAgICAgIHNlcmllcy5jc3Mud2lkdGgsXG4gICAgICAgICAgICAgICAgc2VyaWVzLmNzcy5zaGFkb3csXG4gICAgICAgICAgICAgICAgc2VyaWVzLmRhc2hMZW5ndGgsXG4gICAgICAgICAgICAgICAgc2VyaWVzLmRhc2hTcGFjZUxlbmd0aCxcbiAgICAgICAgICAgICAgICBzZXJpZXMuaXNIb3Jpem9udGFsLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMucGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICBzZXJpZXMuZW5hYmxlTGluZUhvdmVyLFxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgaWYgKHNlcmllcy5wb2ludHNbMF0uZHJhd0NhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgc2VyaWVzLnBvaW50c1swXS5kcmF3Q2FsbGJhY2soY3R4LCBjdXJyWCwgY3VyclksIDAsIDApO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZHJhd0JhcnMoXG4gICAgICAgICAgICAgICAgY3R4LFxuICAgICAgICAgICAgICAgIHdpZHRoLFxuICAgICAgICAgICAgICAgIGhlaWdodCxcbiAgICAgICAgICAgICAgICBzZXJpZXMsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIGJhclNldHNUb0RyYXcsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5yYW5nZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnJhbmdlLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzXG4gICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy50aWNrcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5waXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgIGN1cnJCYXIsXG4gICAgICAgICAgICAgICAgb2Zmc2V0LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIWlzTGluZShzZXJpZXMpKSBjdXJyQmFyKys7XG4gICAgfVxuICAgIGlmIChjc3MuYXhpc0Nzcy5ub0dyYXBoT3V0c2lkZUF4aXMpIHtcbiAgICAgICAgY29uc3Qgc2hvdWxkRmlsbE91dHNpZGVYID0gY3NzLmF4aXNDc3Mubm9HcmFwaE91dHNpZGVBeGlzLnkgPyBjc3MuYXhpc0Nzcy5ub0dyYXBoT3V0c2lkZUF4aXMueCA6IGZhbHNlO1xuICAgICAgICBjb25zdCBzaG91bGRGaWxsT3V0c2lkZVkgPSBjc3MuYXhpc0Nzcy5ub0dyYXBoT3V0c2lkZUF4aXMueSA/IGNzcy5heGlzQ3NzLm5vR3JhcGhPdXRzaWRlQXhpcy55IDogZmFsc2U7XG5cbiAgICAgICAgZmlsbFBhcnRzT3V0c2lkZUdyYXBoKGN0eCwgaGVpZ2h0LCB3aWR0aCwgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLCBzaG91bGRGaWxsT3V0c2lkZVksIHNob3VsZEZpbGxPdXRzaWRlWCk7XG5cbiAgICAgICAgaWYgKHNob3VsZEZpbGxPdXRzaWRlWSAmJiBzaG91bGREcmF3WUF4aXMpIHtcbiAgICAgICAgICAgIGRyYXdZQXhpcyhjdHgsIHdpZHRoLCBoZWlnaHQsIGNzcy5heGlzQ3NzLCBjc3MuY2FudmFzQ3NzLnBhZGRpbmcpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNob3VsZEZpbGxPdXRzaWRlWCAmJiBzaG91bGREcmF3WEF4aXMpIHtcbiAgICAgICAgICAgIGRyYXdYQXhpcyhjdHgsIHdpZHRoLCBoZWlnaHQsIGNzcy5heGlzQ3NzLCBjc3MuY2FudmFzQ3NzLnBhZGRpbmcpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0b3RhbFNldHNUb0RyYXc7IGkrKykge1xuICAgICAgICBjb25zdCBzZXJpZXMgPSBkYXRhU2V0W2ldO1xuXG4gICAgICAgIGlmIChpc0xpbmUoc2VyaWVzKSkge1xuICAgICAgICAgICAgZHJhd1BvaW50cyhcbiAgICAgICAgICAgICAgICBjdHgsXG4gICAgICAgICAgICAgICAgd2lkdGgsXG4gICAgICAgICAgICAgICAgaGVpZ2h0LFxuICAgICAgICAgICAgICAgIHNlcmllcy5wb2ludHMsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIHNlcmllcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnRpY2tzLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5yYW5nZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zLnBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgaGFzQmFycyxcbiAgICAgICAgICAgICAgICBvZmZzZXQsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKGlzSUVvck9sZEVkZ2UoKSkge1xuICAgICAgICAgICAgICAgIGNyZWF0ZUxpbmVQYXRoKFxuICAgICAgICAgICAgICAgICAgICBjdHgsXG4gICAgICAgICAgICAgICAgICAgIHdpZHRoLFxuICAgICAgICAgICAgICAgICAgICBoZWlnaHQsXG4gICAgICAgICAgICAgICAgICAgIHNlcmllcy5wb2ludHMsXG4gICAgICAgICAgICAgICAgICAgIGNzcy5jYW52YXNDc3MucGFkZGluZyxcbiAgICAgICAgICAgICAgICAgICAgc2VyaWVzLFxuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy50aWNrcyxcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgaGFzQmFycyxcbiAgICAgICAgICAgICAgICAgICAgb2Zmc2V0LFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBkcmF3QXhlc1RpY2tzKGN0eCwgd2lkdGgsIGhlaWdodCwgY3NzLmF4aXNDc3MsIGNzcy5jYW52YXNDc3MucGFkZGluZywgb3B0aW9ucy5heGlzT3B0aW9ucywgaGFzQmFycywgb2Zmc2V0KTtcblxuICAgIGRyYXdUaXRsZXMoXG4gICAgICAgIGN0eCxcbiAgICAgICAgd2lkdGgsXG4gICAgICAgIGhlaWdodCxcbiAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICBjc3MudGl0bGVDc3MsXG4gICAgICAgIGNzcy5heGlzQ3NzLFxuICAgICAgICBvcHRpb25zLnRpdGxlLFxuICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLm5hbWUsXG4gICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMubmFtZSxcbiAgICApO1xuXG4gICAgc2V0VXBFdmVudExpc3RlbmVycyhjYW52YXMsIG9wdGlvbnMuZXZlbnRzLCBkYXRhU2V0LCBvcHRpb25zLnBpeGVsUmF0aW8pO1xuICAgIGlmICghYWNjZXNzaWJpbGl0eVRhYmxlRGl2ICYmIGRvQWNjZXNzaWJpbGl0eVRhYmxlKSB7XG4gICAgICAgIGFjY2Vzc2liaWxpdHlUYWJsZURpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJESVZcIik7XG4gICAgICAgIGFjY2Vzc2liaWxpdHlUYWJsZURpdi5zZXRBdHRyaWJ1dGUoXCJpZFwiLCBcImFjY2Vzc2liaWxpdHktdGFibGVcIik7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoYWNjZXNzaWJpbGl0eVRhYmxlRGl2KTtcbiAgICB9XG5cbiAgICBjb25zdCBkYXRhU2V0V2l0aG91dERhc2hlZExpbmVzID0gZGF0YVNldC5maWx0ZXIoZnVuY3Rpb24gKHNldCkge1xuICAgICAgICByZXR1cm4gIWlzRGFzaGVkTGluZShzZXQpO1xuICAgIH0pO1xuXG4gICAgaWYgKGZpbmFsRHJhd0NhbGxiYWNrKSB7XG4gICAgICAgIGZpbmFsRHJhd0NhbGxiYWNrKGN0eCk7XG4gICAgfVxuXG4gICAgaWYgKGRvQWNjZXNzaWJpbGl0eVRhYmxlKSBjcmVhdGVBY2Nlc3NpYmlsaXR5VGFibGUob3B0aW9ucywgY3NzLCBkYXRhU2V0V2l0aG91dERhc2hlZExpbmVzLCBhY2Nlc3NpYmlsaXR5VGFibGVEaXYpO1xufVxuIl19

        Object.defineProperties(exports, {
            Point: {
                'get': function() {
                    return Point;
                },
                enumerable: true
            },
            isLine: {
                value: isLine,
                enumerable: true
            },
            isBar: {
                value: isBar,
                enumerable: true
            },
            isDashedLine: {
                value: isDashedLine,
                enumerable: true
            },
            isIEorOldEdge: {
                value: isIEorOldEdge,
                enumerable: true
            },
            drawGrid: {
                value: drawGrid,
                enumerable: true
            },
            drawAxesTicks: {
                value: drawAxesTicks,
                enumerable: true
            },
            drawXAxis: {
                value: drawXAxis,
                enumerable: true
            },
            drawYAxis: {
                value: drawYAxis,
                enumerable: true
            },
            drawTitles: {
                value: drawTitles,
                enumerable: true
            },
            addCoordToPoint: {
                value: addCoordToPoint,
                enumerable: true
            },
            drawDashedLine: {
                value: drawDashedLine,
                enumerable: true
            },
            drawLine: {
                value: drawLine,
                enumerable: true
            },
            drawPoints: {
                value: drawPoints,
                enumerable: true
            },
            drawBars: {
                value: drawBars,
                enumerable: true
            },
            fillPartsOutsideGraph: {
                value: fillPartsOutsideGraph,
                enumerable: true
            },
            createLinePath: {
                value: createLinePath,
                enumerable: true
            },
            drawGraph: {
                value: drawGraph,
                enumerable: true
            }
        });

        window.Point = Point;
        window.drawGraph = drawGraph;
    
    });
    defineAmd("@rmlibrary/html-pdf/src/base/colors.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var hexColor3 = /^#([\da-f])([\da-f])([\da-f])$/i,
            hexColor6 = /^#([0-9]{6})$/i,
            // SOURCE: https://www.w3.org/TR/css3-color/
            namedColors = {
                black: [0, 0, 0],
                silver: [192, 192, 192],
                gray: [128, 128, 128],
                white: [255, 255, 255],
                maroon: [128, 0, 0],
                red: [255, 0, 0],
                purple: [128, 0, 128],
                fuchsia: [255, 0, 255],
                green: [0, 128, 0],
                lime: [0, 255, 0],
                olive: [128, 128, 0],
                yellow: [255, 255, 0],
                navy: [0, 0, 128],
                blue: [0, 0, 255],
                teal: [0, 128, 128],
                aqua: [0, 255, 255],
                aliceblue: [240, 248, 255],
                antiquewhite: [250, 235, 215],
                aquamarine: [127, 255, 212],
                azure: [240, 255, 255],
                beige: [245, 245, 220],
                bisque: [255, 228, 196],
                blanchedalmond: [255, 235, 205],
                blueviolet: [138, 43, 226],
                brown: [165, 42, 42],
                burlywood: [222, 184, 135],
                cadetblue: [95, 158, 160],
                chartreuse: [127, 255, 0],
                chocolate: [210, 105, 30],
                coral: [255, 127, 80],
                cornflowerblue: [100, 149, 237],
                cornsilk: [255, 248, 220],
                crimson: [220, 20, 60],
                cyan: [0, 255, 255],
                darkblue: [0, 0, 139],
                darkcyan: [0, 139, 139],
                darkgoldenrod: [184, 134, 11],
                darkgray: [169, 169, 169],
                darkgreen: [0, 100, 0],
                darkgrey: [169, 169, 169],
                darkkhaki: [189, 183, 107],
                darkmagenta: [139, 0, 139],
                darkolivegreen: [85, 107, 47],
                darkorange: [255, 140, 0],
                darkorchid: [153, 50, 204],
                darkred: [139, 0, 0],
                darksalmon: [233, 150, 122],
                darkseagreen: [143, 188, 143],
                darkslateblue: [72, 61, 139],
                darkslategray: [47, 79, 79],
                darkslategrey: [47, 79, 79],
                darkturquoise: [0, 206, 209],
                darkviolet: [148, 0, 211],
                deeppink: [255, 20, 147],
                deepskyblue: [0, 191, 255],
                dimgray: [105, 105, 105],
                dimgrey: [105, 105, 105],
                dodgerblue: [30, 144, 255],
                firebrick: [178, 34, 34],
                floralwhite: [255, 250, 240],
                forestgreen: [34, 139, 34],
                gainsboro: [220, 220, 220],
                ghostwhite: [248, 248, 255],
                gold: [255, 215, 0],
                goldenrod: [218, 165, 32],
                greenyellow: [173, 255, 47],
                grey: [128, 128, 128],
                honeydew: [240, 255, 240],
                hotpink: [255, 105, 180],
                indianred: [205, 92, 92],
                indigo: [75, 0, 130],
                ivory: [255, 255, 240],
                khaki: [240, 230, 140],
                lavender: [230, 230, 250],
                lavenderblush: [255, 240, 245],
                lawngreen: [124, 252, 0],
                lemonchiffon: [255, 250, 205],
                lightblue: [173, 216, 230],
                lightcoral: [240, 128, 128],
                lightcyan: [224, 255, 255],
                lightgoldenrodyellow: [250, 250, 210],
                lightgray: [211, 211, 211],
                lightgreen: [144, 238, 144],
                lightgrey: [211, 211, 211],
                lightpink: [255, 182, 193],
                lightsalmon: [255, 160, 122],
                lightseagreen: [32, 178, 170],
                lightskyblue: [135, 206, 250],
                lightslategray: [119, 136, 153],
                lightslategrey: [119, 136, 153],
                lightsteelblue: [176, 196, 222],
                lightyellow: [255, 255, 224],
                limegreen: [50, 205, 50],
                linen: [250, 240, 230],
                magenta: [255, 0, 255],
                mediumaquamarine: [102, 205, 170],
                mediumblue: [0, 0, 205],
                mediumorchid: [186, 85, 211],
                mediumpurple: [147, 112, 219],
                mediumseagreen: [60, 179, 113],
                mediumslateblue: [123, 104, 238],
                mediumspringgreen: [0, 250, 154],
                mediumturquoise: [72, 209, 204],
                mediumvioletred: [199, 21, 133],
                midnightblue: [25, 25, 112],
                mintcream: [245, 255, 250],
                mistyrose: [255, 228, 225],
                moccasin: [255, 228, 181],
                navajowhite: [255, 222, 173],
                oldlace: [253, 245, 230],
                olivedrab: [107, 142, 35],
                orange: [255, 165, 0],
                orangered: [255, 69, 0],
                orchid: [218, 112, 214],
                palegoldenrod: [238, 232, 170],
                palegreen: [152, 251, 152],
                paleturquoise: [175, 238, 238],
                palevioletred: [219, 112, 147],
                papayawhip: [255, 239, 213],
                peachpuff: [255, 218, 185],
                peru: [205, 133, 63],
                pink: [255, 192, 203],
                plum: [221, 160, 221],
                powderblue: [176, 224, 230],
                rosybrown: [188, 143, 143],
                royalblue: [65, 105, 225],
                saddlebrown: [139, 69, 19],
                salmon: [250, 128, 114],
                sandybrown: [244, 164, 96],
                seagreen: [46, 139, 87],
                seashell: [255, 245, 238],
                sienna: [160, 82, 45],
                skyblue: [135, 206, 235],
                slateblue: [106, 90, 205],
                slategray: [112, 128, 144],
                slategrey: [112, 128, 144],
                snow: [255, 250, 250],
                springgreen: [0, 255, 127],
                steelblue: [70, 130, 180],
                tan: [210, 180, 140],
                thistle: [216, 191, 216],
                tomato: [255, 99, 71],
                turquoise: [64, 224, 208],
                violet: [238, 130, 238],
                wheat: [245, 222, 179],
                whitesmoke: [245, 245, 245],
                yellowgreen: [154, 205, 50]
            };

        function parseHexColor(c, reg) {
            var match = c.match(reg);
            if (!match) {
                return null;
            }

            return match.slice(1).map(function(n) {
                return parseInt(n, 16);
            });
        }

        function parseHex3Color(c) {
            return parseHexColor(c, hexColor3);
        }

        function parseHex6Color(c) {
            return parseHexColor(c, hexColor6);
        }

        function getColorRGB(c) {
            if (typeof c === "string") {
                var ret = parseHex3Color(c) || parseHex6Color(c) || namedColors[c];
                if (ret) {
                    return ret;
                }
            } else if (Array.isArray(c)) {
                if (
                    c.length >= 3 &&
                    c.every(function(n) {
                        return typeof n === "number";
                    })
                ) {
                    return c.slice(0, 3);
                }
            }
            throw new Error("Invalid colour");
        }

        function extendColors(newColors) {
            for (var c in newColors) {
                if (Object.prototype.hasOwnProperty.call(newColors, c)) {
                    namedColors[c] = newColors[c];
                }
            }
        }

        module.exports = {
            getRGB: getColorRGB,
            extendColors: extendColors
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/base/pageSizes.js", ['require', 'exports', 'module'], function(require, exports, module) {
        // From jsPDF source: https://github.com/MrRio/jsPDF/blob/master/jspdf.js#L61
        module.exports = {
            a0: [2383.94, 3370.39],
            a1: [1683.78, 2383.94],
            a2: [1190.55, 1683.78],
            a3: [841.89, 1190.55],
            a4: [595.28, 841.89],
            a5: [419.53, 595.28],
            a6: [297.64, 419.53],
            a7: [209.76, 297.64],
            a8: [147.4, 209.76],
            a9: [104.88, 147.4],
            a10: [73.7, 104.88],
            b0: [2834.65, 4008.19],
            b1: [2004.09, 2834.65],
            b2: [1417.32, 2004.09],
            b3: [1000.63, 1417.32],
            b4: [708.66, 1000.63],
            b5: [498.9, 708.66],
            b6: [354.33, 498.9],
            b7: [249.45, 354.33],
            b8: [175.75, 249.45],
            b9: [124.72, 175.75],
            b10: [87.87, 124.72],
            c0: [2599.37, 3676.54],
            c1: [1836.85, 2599.37],
            c2: [1298.27, 1836.85],
            c3: [918.43, 1298.27],
            c4: [649.13, 918.43],
            c5: [459.21, 649.13],
            c6: [323.15, 459.21],
            c7: [229.61, 323.15],
            c8: [161.57, 229.61],
            c9: [113.39, 161.57],
            c10: [79.37, 113.39],
            dl: [311.81, 623.62],
            letter: [612, 792],
            "government-letter": [576, 756],
            legal: [612, 1008],
            "junior-legal": [576, 360],
            ledger: [1224, 792],
            tabloid: [792, 1224],
            "credit-card": [153, 243]
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/base/hr.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var colorUtil = require("./colors");
        var a11y = require("./a11y");

        function PDFHr(color, height) {
            if (typeof color === "number") {
                height = color;
                color = "black";
            }
            this.color = color || "black";
            this.height = typeof color === "number" ? color : height || 0;

            // TODO: validate the inputs
        }
        PDFHr.prototype.calc = function(cursor) {
            return {
                width: cursor.width,
                height: this.height === 0 ? 1 : this.height
            };
        };
        PDFHr.prototype.draw = function(cursor) {
            return a11y.artifact(
                cursor,
                function() {
                    cursor.doc.setFillColor.apply(cursor.doc, colorUtil.getRGB(this.color));
                    cursor.doc.rect(cursor.x, cursor.y, cursor.width, this.height, "F");

                    return this.calc(cursor);
                },
                this
            );
        };

        module.exports = PDFHr;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/text.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var colorUtil = require("./colors");
        var a11y = require("./a11y");

        var defaultFont = "helvetica";

        function PDFText(options, textArr) {
            if (Array.isArray(options) || typeof options === "string") {
                textArr = options;
                options = {};
            }
            if (typeof textArr === "string") {
                textArr = [textArr];
            }
            options = options || {};

            this.text = textArr || [];

            // TODO: validate the inputs

            this.size = util.getOption(options, "size", 16);
            this.font = util.getOption(options, "font", defaultFont).toLowerCase();
            this.italic = util.getOption(options, "italic", false);
            this.bold = util.getOption(options, "bold", false);
            this.spacing = util.getOption(options, "spacing", 0);
            this.color = util.getOption(options, "color", "black");
            this.align = util.getOption(options, "align", "left");
            this.lineHeight = util.getOption(options, "lineHeight", 1);
            this.role = util.getOption(options, "role", "p");
            this.ascender = 0.75; // TODO: Fix this. This is specific to Helvetica
            this.transform = util.getOption(options, "transform", "none").toLowerCase();
            this.letterSpacing = util.getOption(options, "letterSpacing", 0);
            this.avoidBreakBefore = util.getOption(options, "avoidBreakBefore", false);

            for (var i = 0; i < this.text.length; i++) {
                if (typeof this.text[i] === "string") {
                    this.text[i] = {
                        text: this.text[i]
                    };
                }

                this.chunkStyles(this.text[i]);
            }

            this.cache = new util.CalcCache();
        }

        PDFText.setDefaultFont = function(font) {
            defaultFont = font;
        };

        PDFText.prototype.invalidate = function() {
            this.cache.clear();
        };

        PDFText.prototype.chunkStyles = function(chunk) {
            chunk.size = util.getOption(chunk, "size", this.size);
            chunk.font = util.getOption(chunk, "font", this.font);
            chunk.lineHeight = util.getOption(chunk, "lineHeight", this.lineHeight);
            chunk.italic = util.getOption(chunk, "italic", this.italic);
            chunk.bold = util.getOption(chunk, "bold", this.bold);
            chunk.color = util.getOption(chunk, "color", this.color);
            chunk.verticalAlign = util.getOption(chunk, "verticalAlign", "baseline");
            chunk.href = util.getOption(chunk, "href", null);
            chunk.transform = util.getOption(chunk, "transform", this.transform).toLowerCase();
            chunk.letterSpacing = util.getOption(chunk, "letterSpacing", this.letterSpacing);
            chunk.style = "normal";

            if (chunk.bold && chunk.italic) {
                chunk.style = "bolditalic";
            } else if (chunk.bold) {
                chunk.style = "bold";
            } else if (chunk.italic) {
                chunk.style = "italic";
            }

            //chunk.text = chunk.text || "";
            if (typeof chunk.text === "undefined") {
                chunk.text = "";
            }

            if (chunk.transform === "uppercase") {
                chunk.text = chunk.text.toLocaleUpperCase();
            }
            if (chunk.transform === "lowercase") {
                chunk.text = chunk.text.toLocaleLowerCase();
            }
        };

        PDFText.prototype.newLine = function() {
            return {
                lineHeight: null,
                width: 0,
                size: this.size,
                chunks: []
            };
        };

        var whiteSpaceRegExp = /[ \f\n\r\t\v\u1680\u180e\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]/;

        function splitString(str) {
            var arr = [],
                word = "",
                lastWasWhite = false;
            for (var i = 0; i < str.length; i++) {
                var char = str.charAt(i);
                if (whiteSpaceRegExp.test(char)) {
                    if (!lastWasWhite) {
                        arr.push(word);
                        word = "";
                    }
                    lastWasWhite = true;
                } else {
                    lastWasWhite = false;
                    word += char;
                }
            }
            arr.push(word);
            return arr;
        }

        function getStringWidth(doc, txt, size, letterSpacing) {
            var extraSpacing = isNaN(letterSpacing) ? 0 : letterSpacing * txt.length;
            return doc.getStringUnitWidth(txt) * size + extraSpacing;
        }

        PDFText.prototype.splitLines = function(cursor) {
            var textArr = this.text.slice(0);

            var that = this,
                maxWidth = cursor.width,
                doc = cursor.doc,
                lines = [],
                currentLine,
                remainingWidth = maxWidth;

            textArr.forEach(function(chunk) {
                if (!currentLine) {
                    currentLine = that.newLine();
                    lines.push(currentLine);
                }

                if (chunk.isInlineBlock && chunk.isInlineBlock()) {
                    var inlineBlockCalc = chunk.calc(cursor);
                    chunk.width = inlineBlockCalc.width;
                    chunk.height = inlineBlockCalc.height;
                    chunk.baseline = inlineBlockCalc.baseline;

                    if (inlineBlockCalc.width > remainingWidth) {
                        currentLine = that.newLine();
                        lines.push(currentLine);
                        currentLine.chunks.push(chunk);
                        remainingWidth = maxWidth - inlineBlockCalc.width;
                        currentLine.width = inlineBlockCalc.width;
                        if (remainingWidth <= 0) {
                            currentLine = that.newLine();
                            remainingWidth = maxWidth;
                            currentLine.width = 0;
                        }
                    } else {
                        currentLine.chunks.push(chunk);
                        remainingWidth -= inlineBlockCalc.width;
                        currentLine.width = maxWidth - remainingWidth;
                    }
                } else {
                    doc.setFont(chunk.font, chunk.style);
                    var lineWidth = getStringWidth(doc, chunk.text, chunk.size, chunk.letterSpacing);

                    if (lineWidth > remainingWidth) {
                        var split = splitString(chunk.text), //chunk.text.split(/\s+/g),
                            newChunk;

                        newChunk = util.cloneObj(chunk);
                        newChunk.text = "";
                        newChunk.width = 0;
                        currentLine.chunks.push(newChunk);

                        split.forEach(function(word, i) {
                            var newText = i === 0 ? word : newChunk.text + " " + word;
                            lineWidth = getStringWidth(doc, newText, chunk.size, chunk.letterSpacing);
                            if (lineWidth > remainingWidth) {
                                currentLine.width = maxWidth - remainingWidth + newChunk.width;

                                remainingWidth = maxWidth;
                                currentLine = that.newLine();
                                lines.push(currentLine);
                                newChunk = util.cloneObj(chunk);
                                newChunk.text = word;
                                lineWidth = getStringWidth(doc, word, chunk.size, chunk.letterSpacing);
                                newChunk.width = lineWidth;
                                currentLine.chunks.push(newChunk);
                            } else {
                                newChunk.text = newText;
                                newChunk.width = lineWidth;
                            }
                        });
                        remainingWidth -= lineWidth;
                        currentLine.width = maxWidth - remainingWidth;
                    } else {
                        currentLine.chunks.push(chunk);
                        chunk.width = lineWidth;
                        remainingWidth -= lineWidth;
                        currentLine.width = maxWidth - remainingWidth;
                    }
                }
            });

            lines.forEach(function(line) {
                var top = 0,
                    bottom = 0,
                    height = 0;

                line.chunks.forEach(function(chunk) {
                    var parentSize = line.size || chunk.size, // parentStyles.size should always be defined, but this is safe
                        parentAscent = parentSize * that.ascender,
                        lineHeight,
                        ascent,
                        descent;

                    if (chunk.isInlineBlock && chunk.isInlineBlock()) {
                        lineHeight = chunk.height;
                        if (typeof chunk.baseline === "number") {
                            ascent = chunk.baseline;
                        } else {
                            ascent = lineHeight;
                        }
                    } else {
                        lineHeight = chunk.lineHeight * chunk.size;
                        ascent = lineHeight * that.ascender;
                    }
                    descent = lineHeight - ascent;

                    var vAlignType = (chunk._vAlignType = chunk.verticalAlign);
                    if (!vAlignType) {
                        vAlignType = chunk._vAlignType = "baseline";
                    } else if (typeof vAlignType === "number") {
                        vAlignType = chunk._vAlignType = "length";
                    }
                    // TODO - percentage

                    var dBaseline;

                    switch (vAlignType) {
                        case "length":
                            top = Math.max(ascent + chunk.verticalAlign, top);
                            bottom = Math.max(descent - chunk.verticalAlign, bottom);
                            height = Math.max(height, top - bottom);
                            break;
                            // TODO - percentage
                        case "top":
                        case "bottom":
                            height = Math.max(height, lineHeight);
                            break;
                        case "sub": // TODO - needs parent size
                            dBaseline = parentSize * 0.2;
                            top = Math.max(ascent - dBaseline, top);
                            bottom = Math.max(descent + dBaseline, bottom);
                            height = Math.max(height, lineHeight);
                            break;
                        case "super": // TODO - needs parent size
                            dBaseline = parentSize * -0.45;
                            top = Math.max(ascent - dBaseline, top);
                            bottom = Math.max(descent + dBaseline, bottom);
                            height = Math.max(height, lineHeight);
                            break;
                        case "middle": // TODO - needs parent size
                            top = Math.max((chunk.size + parentAscent) / 2, top);
                            bottom = Math.max((chunk.size - parentAscent) / 2, bottom);
                            height = Math.max(height, lineHeight);
                            break;
                        case "baseline":
                            top = Math.max(ascent, top);
                            bottom = Math.max(descent, bottom);
                            height = Math.max(height, lineHeight);
                            break;
                    }
                });

                height = Math.max(height, top + bottom);
                if (typeof line.lineHeight === "number") {
                    height = line.lineHeight;
                }
                var extra = (height - (top + bottom)) / 2;

                line.chunks.forEach(function(chunk) {
                    var parentSize = line.size || chunk.size, // parentStyles.size should always be defined, but this is safe
                        lineHeight,
                        ascent,
                        descent,
                        parentAscent = parentSize * that.ascender,
                        dy;

                    if (chunk.isInlineBlock && chunk.isInlineBlock()) {
                        lineHeight = chunk.height;
                        if (typeof chunk.baseline === "number") {
                            ascent = chunk.baseline;
                        } else {
                            ascent = lineHeight;
                        }
                    } else {
                        lineHeight = chunk.lineHeight * chunk.size;
                        ascent = lineHeight * that.ascender;
                    }
                    descent = lineHeight - ascent;

                    var dBaseline;

                    switch (chunk._vAlignType) {
                        case "length":
                            dy = extra + top + chunk.verticalAlign;
                            break;
                            // TODO - percentage
                        case "top":
                            dy = ascent;
                            break;
                        case "bottom":
                            dy = height - descent;
                            break;
                        case "sub":
                            dBaseline = parentSize * 0.2;
                            dy = top + extra + dBaseline;
                            break;
                        case "super":
                            dBaseline = parentSize * -0.45;
                            dy = top + extra + dBaseline;
                            break;
                        case "middle":
                            dy = top + extra - parentAscent / 2 - lineHeight / 2 + ascent;
                            break;
                        case "baseline":
                            dy = top + extra;
                            break;
                    }
                    chunk.dy = dy;
                    chunk.ascent = ascent;
                    chunk.descent = descent;
                });

                line.baseline = extra + top;
                line.lineHeight = height;
            });
            return lines;
        };

        function hashCursor(cursor) {
            return cursor.width;
        }

        PDFText.prototype.calc = function(cursor) {
            if (this.cache.has(hashCursor(cursor))) {
                return this.cache.get(hashCursor(cursor));
            }

            var lines = this.splitLines(cursor), //cursor.width, cursor.doc),
                that = this;

            var baseline;
            var firstBaseline;
            var height = 0;
            lines.forEach(function(line, i) {
                if (typeof firstBaseline !== "number") {
                    firstBaseline = line.baseline;
                }
                baseline = baseline ? line.baseline : height + line.baseline;
                height += line.lineHeight;
                if (i !== lines.length - 1) {
                    height += that.spacing;
                }
            });

            var width = cursor.width;
            if (height === 0) {
                width = 0;
            } else if (lines.length === 1) {
                width = lines[0].width + 1;
            }

            var ret = {
                width: width,
                height: height,
                baseline: baseline,
                firstBaseline: firstBaseline
            };
            this.cache.set(hashCursor(cursor), ret);
            return ret;
        };
        PDFText.prototype.draw = function(cursor) {
            var x = cursor.x,
                y = cursor.y,
                doc = cursor.doc,
                height = 0,
                lines = this.splitLines(cursor),
                that = this;

            var baseline;
            var firstBaseline;

            var fn = function() {
                lines.forEach(function(line, i) {
                    var left = x;

                    if (that.align === "center") {
                        left = x + cursor.width / 2 - line.width / 2;
                    }
                    if (that.align === "right") {
                        left = x + cursor.width - line.width;
                    }

                    line.chunks.forEach(function(chunk, i) {
                        var isLastChunkOnLine = i === line.chunks.length - 1;
                        if (chunk.isInlineBlock && chunk.isInlineBlock()) {
                            if (typeof chunk.href === "string") {
                                a11y.structure(cursor, "link", function() {
                                    chunk.draw({
                                        x: left,
                                        y: y + chunk.dy - chunk.ascent,
                                        width: chunk.width,
                                        height: chunk.height,
                                        doc: cursor.doc
                                    });
                                    a11y.link(cursor, left, y + chunk.dy - chunk.ascent, chunk.width, chunk.height, {
                                        url: chunk.href,
                                        alt: chunk.text
                                    });
                                });
                            } else {
                                chunk.draw({
                                    x: left,
                                    y: y + chunk.dy - chunk.ascent,
                                    width: chunk.width,
                                    height: chunk.height,
                                    doc: cursor.doc
                                });
                            }
                            if (isLastChunkOnLine) {
                                a11y.marked(cursor, function() {
                                    doc.setFont(chunk.font, chunk.style);
                                    doc.text(" ", left + chunk.width, y + chunk.height); // Required to add a space for a11y
                                });
                            }
                        } else {
                            doc.setFont(chunk.font, chunk.style);
                            doc.setFontSize(chunk.size);
                            doc.setTextColor.apply(doc, colorUtil.getRGB(chunk.color));

                            var txt = isLastChunkOnLine ? chunk.text + " " : chunk.text;

                            if (typeof chunk.href === "string") {
                                a11y.structure(cursor, "link", function() {
                                    a11y.marked(cursor, function() {
                                        doc.text(txt, left, y + chunk.dy, {
                                            charSpace: chunk.letterSpacing
                                        });
                                    });
                                    a11y.link(
                                        cursor,
                                        left,
                                        y + chunk.dy - chunk.ascent,
                                        chunk.width,
                                        chunk.ascent + chunk.descent, {
                                            url: chunk.href,
                                            alt: chunk.text
                                        }
                                    );
                                });
                            } else if (typeof chunk.role === "string") {
                                a11y.structure(
                                    cursor,
                                    chunk.role, {
                                        title: chunk.title,
                                        lang: chunk.lang,
                                        alt: chunk.alt,
                                        expanded: chunk.expanded,
                                        actualText: chunk.actualText
                                    },
                                    function() {
                                        a11y.marked(cursor, function() {
                                            doc.text(txt, left, y + chunk.dy, {
                                                charSpace: chunk.letterSpacing
                                            });
                                        });
                                    }
                                );
                            } else {
                                a11y.marked(cursor, function() {
                                    doc.text(txt, left, y + chunk.dy, {
                                        charSpace: chunk.letterSpacing
                                    });
                                });
                            }
                            if (chunk.underline) {
                                a11y.artifact(cursor, function() {
                                    var underlinePosition = y + chunk.dy + chunk.size * 0.1;
                                    var underlineWidth = chunk.size * 0.04;
                                    doc.setDrawColor.apply(doc, colorUtil.getRGB(chunk.color));
                                    doc.rect(left, underlinePosition, chunk.width, underlineWidth, "F");
                                });
                            }
                        }
                        left += chunk.width;
                    });

                    y += line.lineHeight + that.spacing;
                    if (typeof firstBaseline !== "number") {
                        firstBaseline = line.baseline;
                    }
                    baseline = baseline ? line.baseline : height + line.baseline;
                    height += line.lineHeight;
                    if (i !== lines.length - 1) {
                        height += that.spacing;
                    }
                });
            };

            if (doc.__a11yStructParent) {
                fn();
            } else {
                a11y.structure(cursor, this.role || "p", fn, this);
            }

            return {
                width: cursor.width,
                height: height,
                baseline: baseline,
                firstBaseline: firstBaseline
            };
        };

        module.exports = PDFText;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/block.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var colorUtil = require("./colors");
        var a11y = require("./a11y");

        var defaultDrawBorders = {
            top: true,
            left: true,
            right: true,
            bottom: true,
        };

        function PDFBlock(options, children) {
            if (Array.isArray(options)) {
                children = options;
                options = {};
            }
            options = options || {};
            this.children = children || [];

            // TODO: validate the inputs

            this.borderWidth = util.getOption(options, "borderWidth", 0);
            this.borderTopWidth = util.getOption(options, "borderTopWidth", this.borderWidth);
            this.borderLeftWidth = util.getOption(options, "borderLeftWidth", this.borderWidth);
            this.borderRightWidth = util.getOption(options, "borderRightWidth", this.borderWidth);
            this.borderBottomWidth = util.getOption(options, "borderBottomWidth", this.borderWidth);
            this.borderColor = util.getOption(options, "borderColor", "black");
            this.borderTopColor = util.getOption(options, "borderTopColor", this.borderColor);
            this.borderLeftColor = util.getOption(options, "borderLeftColor", this.borderColor);
            this.borderRightColor = util.getOption(options, "borderRightColor", this.borderColor);
            this.borderBottomColor = util.getOption(options, "borderBottomColor", this.borderColor);
            this.background = util.getOption(options, "background", "none");
            this.backgroundOpacity = util.getOption(options, "backgroundOpacity", 1);
            this.width = util.getOption(options, "width", "auto");
            this.height = util.getOption(options, "height", "auto");
            this.padding = util.getOption(options, "padding", 0);
            this.paddingLeft = util.getOption(options, "paddingLeft", this.padding);
            this.paddingRight = util.getOption(options, "paddingRight", this.padding);
            this.paddingTop = util.getOption(options, "paddingTop", this.padding);
            this.paddingBottom = util.getOption(options, "paddingBottom", this.padding);
            this.margin = util.getOption(options, "margin", 0);
            this.marginLeft = util.getOption(options, "marginLeft", this.margin);
            this.marginRight = util.getOption(options, "marginRight", this.margin);
            this.marginTop = util.getOption(options, "marginTop", this.margin);
            this.marginBottom = util.getOption(options, "marginBottom", this.margin);
            this.columnCount = util.getOption(options, "columnCount", 1);
            this.columnGap = util.getOption(options, "columnGap", 0);
            this.avoidBreakInside = util.getOption(options, "avoidBreakInside", false);
            this.avoidBreakBefore = util.getOption(options, "avoidBreakBefore", false);
            this.overflowHidden = util.getOption(options, "overflowHidden", false);

            this.a11y = util.getOption(options, "a11y", {});
            this.a11yBox = util.getOption(options, "a11yBox", {});

            this.drawHook = util.getOption(options, "drawHook", null);

            this.role = util.getOption(options, "role", null);

            if (this.columnCount > 1) {
                this.children = this.splitChildren().map(function(set) {
                    if (set.length === 1) {
                        return set[0];
                    }
                    return new PDFBlock({}, set);
                });
            }

            this.cache = new util.CalcCache();
        }

        util.definePercentageProp(PDFBlock.prototype, "width", function(cursor, pct) {
            return cursor.width * pct;
        });
        util.definePercentageProp(PDFBlock.prototype, "height", function(cursor, pct) {
            return cursor.height * pct;
        });

        PDFBlock.prototype.invalidate = function() {
            this.cache.clear();
            this.children.forEach(function(child) {
                if (typeof child.invalidate === "function") {
                    child.invalidate();
                }
            });
        };

        PDFBlock.prototype.innerWidth = function(cursor) {
            if (this.width === "auto") {
                return (
                    cursor.width -
                    this.paddingLeft -
                    this.paddingRight -
                    this.marginLeft -
                    this.marginRight -
                    this.borderLeftWidth -
                    this.borderRightWidth
                );
            } else {
                return this.width - this.paddingLeft - this.paddingRight - this.borderLeftWidth - this.borderRightWidth;
            }
        };
        PDFBlock.prototype.innerHeight = function(cursor) {
            if (this.height === "auto" || isNaN(this.height)) {
                return (
                    cursor.height -
                    this.paddingTop -
                    this.paddingBottom -
                    this.marginTop -
                    this.marginBottom -
                    this.borderTopWidth -
                    this.borderBottomWidth
                );
            } else {
                return this.height - this.paddingTop - this.paddingBottom - this.borderTopWidth - this.borderBottomWidth;
            }
        };
        PDFBlock.prototype.boxWidth = function(cursor) {
            if (this.width === "auto") {
                return cursor.width - this.marginLeft - this.marginRight;
            } else {
                return this.width + this.paddingLeft + this.paddingRight + this.borderLeftWidth + this.borderRightWidth;
            }
        };
        PDFBlock.prototype.boxHeight = function(_innerHeight) {
            if (this.height === "auto" || isNaN(this.height)) {
                return _innerHeight + this.paddingTop + this.paddingBottom + this.borderTopWidth + this.borderBottomWidth;
            } else {
                return this.height;
            }
        };
        PDFBlock.prototype.outerWidth = function(cursor) {
            if (this.width === "auto") {
                return cursor.width;
            } else {
                return this.width + this.marginLeft + this.marginRight;
            }
        };
        PDFBlock.prototype.outerHeight = function(_innerHeight) {
            if (this.height === "auto" || isNaN(this.height)) {
                return (
                    _innerHeight +
                    this.paddingTop +
                    this.paddingBottom +
                    this.marginTop +
                    this.marginBottom +
                    this.borderTopWidth +
                    this.borderBottomWidth
                );
            } else {
                return this.height + this.marginTop + this.marginBottom;
            }
        };
        PDFBlock.prototype.getChildCursor = function(cursor) {
            var numCols = this.columnCount;
            var w = this.innerWidth(cursor);
            if (numCols > 1) {
                w = Math.max(0, (w + this.columnGap) / numCols - this.columnGap);
            }
            return {
                x: cursor.x + this.paddingLeft + this.marginLeft + this.borderLeftWidth,
                y: cursor.y + this.paddingTop + this.marginTop + this.borderTopWidth,
                width: w,
                height: this.innerHeight(cursor),
                doc: cursor.doc,
            };
        };

        PDFBlock.prototype.collapsedOuterWidth = function(childrenCollapsedWidth) {
            if (this.width === "auto") {
                return (
                    childrenCollapsedWidth +
                    this.paddingLeft +
                    this.paddingRight +
                    this.borderLeftWidth +
                    this.borderRightWidth +
                    this.marginLeft +
                    this.marginRight
                );
            } else {
                return (
                    this.width +
                    this.paddingLeft +
                    this.paddingRight +
                    this.borderLeftWidth +
                    this.borderRightWidth +
                    this.marginLeft +
                    this.marginRight
                );
            }
        };

        function hashCursor(cursor) {
            return cursor.width + !!cursor._firstOfPage;
        }

        PDFBlock.prototype.clone = function(overrides) {
            var ret = util.extend(Object.create(this.constructor.prototype), this, overrides);
            ret.cache = new util.CalcCache();
            return ret;
        };

        PDFBlock.prototype.splitTop = function(children) {
            return this.clone({
                marginBottom: 0,
                paddingBottom: 0,
                borderBottomWidth: 0,
                children: children || []
            });
        };
        PDFBlock.prototype.splitBottom = function(children) {
            return this.clone({
                marginTop: 0,
                paddingTop: 0,
                borderTopWidth: 0,
                avoidBreakBefore: false,
                children: children || [],
            });
        };
        PDFBlock.prototype.splitMiddle = function(children) {
            return this.clone({
                marginTop: 0,
                paddingTop: 0,
                borderTopWidth: 0,
                marginBottom: 0,
                paddingBottom: 0,
                borderBottomWidth: 0,
                avoidBreakBefore: false,
                children: children || [],
            });
        };

        PDFBlock.prototype.splitChildren = function() {
            var sets = [];
            this.children.forEach(function(child) {
                if (child.absolute) {
                    return;
                }

                var childSplit;
                if (
                    typeof child.split === "function" &&
                    !child.avoidBreakInside &&
                    (!child.columnCount || child.columnCount === 1)
                ) {
                    childSplit = child.split();
                } else {
                    childSplit = [child];
                }
                if (sets.length > 0 && child.avoidBreakBefore) {
                    sets[sets.length - 1].push(childSplit.shift());
                }
                sets = sets.concat(
                    childSplit.map(function(c) {
                        return [c];
                    })
                );
            });
            return sets;
        };

        PDFBlock.prototype.split = function() {
            var sets = this.splitChildren();

            if (sets.length <= 1) {
                return [this];
            }
            var first = this.splitTop(sets.shift());
            var last = this.splitBottom(sets.pop());
            var that = this;
            var ret = [first].concat(
                sets.map(function(s) {
                    return that.splitMiddle(s);
                }),
                last
            );
            return ret;
        };

        PDFBlock.prototype.splitToHeight = function(cursor, noRecursive) {
            var measure = this.calc(cursor);

            if (this.avoidBreakInside || measure.height < cursor.height) {
                return [this];
            }

            var splitHeight = cursor.height;
            var splitChildren = this.split();
            var ret = [];
            var height = 0;

            for (var i = 0; i < splitChildren.length; i++) {
                if (splitChildren[i].absolute) {
                    continue;
                }

                measure = splitChildren[i].calc(util.extend({}, cursor, {
                    _firstOfPage: cursor._firstOfPage && i === 0
                }));
                height += measure.height;

                if (height > splitHeight) {
                    ret.push(splitChildren.splice(0, i));
                    if (noRecursive) {
                        break;
                    }
                    i = 0;
                    measure = splitChildren[i].calc(util.extend({}, cursor, {
                        _firstOfPage: cursor._firstOfPage
                    }));
                    height = measure.height;
                }
            }
            ret.push(splitChildren);

            return ret.map(function(childArr) {
                return new PDFBlock({}, childArr);
            });
        };

        function splitHeights(heights, h) {
            var cols = [],
                currentHeight = 0,
                tmpHeight = 0,
                firstInCol = 0;
            for (var i = 0; i < heights.length; i++) {
                tmpHeight = currentHeight + heights[i];
                if (tmpHeight > h) {
                    cols.push(i - firstInCol);
                    firstInCol = i;
                    tmpHeight = heights[i];
                }
                currentHeight = tmpHeight;
            }
            if (firstInCol < heights.length) {
                cols.push(heights.length - firstInCol);
            }
            return cols;
        }

        function getColumns(heights, h) {
            return splitHeights(heights, h).length;
        }

        function getColumnHeight(childHeights, numCol) {
            if (childHeights.length === 0) {
                return 0;
            }
            var max = childHeights.reduce(function(a, b) {
                return a + b;
            });
            var min = childHeights.reduce(function(a, b) {
                return Math.max(a, b);
            });
            if (min <= 0) {
                return 0;
            }
            var minCol = getColumns(childHeights, min);
            if (minCol <= numCol) {
                return min;
            }
            var maxCol = getColumns(childHeights, max);
            var tmp, tmpCol;
            while (minCol !== numCol || maxCol !== numCol) {
                if (max - min < 0.05) {
                    return max;
                }
                tmp = (max - min) / 2 + min;
                tmpCol = getColumns(childHeights, tmp);
                if (tmpCol <= numCol) {
                    max = tmp;
                    maxCol = tmpCol;
                } else {
                    min = tmp;
                    minCol = tmpCol;
                }
            }
            return min;
        }

        PDFBlock.prototype.calc = function(cursor) {
            this.__cursor = cursor;
            if (this.cache.has(hashCursor(cursor))) {
                return this.cache.get(hashCursor(cursor));
            }

            var childCursor = this.getChildCursor(cursor),
                ret,
                _innerHeight = 0,
                measure,
                baseline,
                firstBaseline,
                childrenCollapsedWidth = 0,
                childHeights = [],
                _columns;

            for (var i = 0; i < this.children.length; i++) {
                if (this.children[i].absolute) {
                    continue;
                }

                childCursor._firstOfPage = cursor._firstOfPage && i === 0;
                childCursor._lastOfPage = cursor._lastOfPage && i === this.children.length - 1;

                measure = this.children[i].calc(childCursor);

                if (measure._collapsedWidth) {
                    childrenCollapsedWidth = Math.max(childrenCollapsedWidth, measure._collapsedWidth);
                } else {
                    childrenCollapsedWidth = Math.max(childrenCollapsedWidth, measure.width);
                }

                if (typeof measure.baseline === "number") {
                    baseline = measure.baseline + (childCursor.y - cursor.y);
                }
                if (typeof measure.firstBaseline === "number" && typeof firstBaseline !== "number") {
                    firstBaseline = measure.firstBaseline + (childCursor.y - cursor.y);
                }

                childHeights.push(measure.height);
                _innerHeight += measure.height;
                childCursor.y += measure.height;
            }

            if (this.columnCount > 1) {
                _innerHeight = getColumnHeight(childHeights, this.columnCount);
                _columns = splitHeights(childHeights, _innerHeight);
            }

            ret = {
                width: this.outerWidth(cursor),
                height: this.outerHeight(_innerHeight),
                _innerHeight: _innerHeight,
                _columns: _columns,
                baseline: baseline,
                firstBaseline: firstBaseline,
                _collapsedWidth: this.collapsedOuterWidth(childrenCollapsedWidth),
            };

            // Absolute Children
            childCursor = {
                x: cursor.x,
                y: cursor.y,
                width: this.boxWidth(cursor),
                height: this.boxHeight(_innerHeight),
                doc: cursor.doc,
            };

            for (i = 0; i < this.children.length; i++) {
                if (!this.children[i].absolute) {
                    continue;
                }

                this.children[i].calc(childCursor);
            }

            this.cache.set(hashCursor(cursor), ret);
            return ret;
        };

        PDFBlock.prototype.drawBackground = function(cursor, box, measure) {
            if (typeof cursor._drawBorders !== "undefined" && !cursor._drawBorders) {
                return;
            }

            var borderCorrection = {
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
            };

            if (this.borderLeftWidth > 0) {
                borderCorrection.left = this.borderLeftWidth / 2;
                borderCorrection.right = this.borderLeftWidth / 2;
            }
            if (this.borderRightWidth > 0) {
                borderCorrection.right += this.borderRightWidth / 2;
            }
            if (this.borderTopWidth > 0) {
                borderCorrection.top = this.borderTopWidth / 2;
                borderCorrection.bottom = this.borderTopWidth / 2;
            }
            if (this.borderBottomWidth > 0) {
                borderCorrection.bottom += this.borderBottomWidth / 2;
            }

            var doc = cursor.doc;
            if (measure) {
                measure = this.calc(cursor);
            }
            if (!box) {
                box = {
                    x: cursor.x + this.marginLeft + borderCorrection.left,
                    y: cursor.y + this.marginTop + borderCorrection.top,
                    width: this.boxWidth(cursor) - borderCorrection.right,
                    height: this.boxHeight(measure._innerHeight) - borderCorrection.bottom,
                };
            } else {
                box = {
                    x: box.x + borderCorrection.left,
                    y: box.y + borderCorrection.top,
                    width: box.width - borderCorrection.right,
                    height: box.height - borderCorrection.bottom,
                };
            }

            if (this.background !== "none" && box.height > 0 && box.width > 0) {
                a11y.artifact(
                    cursor,
                    function() {
                        doc.setFillColor.apply(doc, colorUtil.getRGB(this.background));
                        if (this.backgroundOpacity < 1) {
                            doc.setFillOpacity(this.backgroundOpacity);
                        }
                        doc.rect(box.x, box.y, box.width, box.height, "F");
                        if (this.backgroundOpacity < 1) {
                            doc.setFillOpacity(1);
                        }
                    },
                    this
                );
            }
        };

        PDFBlock.prototype.drawBorders = function(cursor, box, measure) {
            if (typeof cursor._drawBorders !== "undefined" && !cursor._drawBorders) {
                return;
            }

            var doc = cursor.doc;

            if (measure) {
                measure = this.calc(cursor);
            }
            if (!box) {
                box = {
                    x: cursor.x + this.marginLeft,
                    y: cursor.y + this.marginTop,
                    width: this.boxWidth(cursor),
                    height: this.boxHeight(measure._innerHeight),
                };
            }

            var _drawBorders = (function() {
                if (!cursor._drawBorders || typeof cursor._drawBorders !== "object") {
                    return defaultDrawBorders;
                } else {
                    return cursor._drawBorders;
                }
            })();

            if (
                (this.borderTopWidth <= 0 || !_drawBorders.top) &&
                (this.borderRightWidth <= 0 || !_drawBorders.right) &&
                (this.borderBottomWidth <= 0 || !_drawBorders.bottom) &&
                (this.borderLeftWidth <= 0 || !_drawBorders.left)
            ) {
                return;
            }

            a11y.artifact(
                cursor,
                function() {
                    if (this.borderTopWidth > 0 && _drawBorders.top) {
                        // inset = this.borderTopWidth / 2;
                        // doc.setDrawColor.apply(doc, colorUtil.getRGB(this.borderTopColor));
                        // doc.setLineWidth(this.borderTopWidth);
                        // doc.line(box.x, box.y + inset, box.x + box.width, box.y + inset);
                        doc.setFillColor.apply(doc, colorUtil.getRGB(this.borderTopColor));
                        doc.rect(box.x, box.y, box.width, this.borderTopWidth, "F");
                    }
                    if (this.borderRightWidth > 0 && _drawBorders.right) {
                        // inset = this.borderRightWidth / 2;
                        // doc.setDrawColor.apply(doc, colorUtil.getRGB(this.borderRightColor));
                        // doc.setLineWidth(this.borderRightWidth);
                        // doc.line(box.x + box.width - inset, box.y, box.x + box.width - inset, box.y + box.height);
                        doc.setFillColor.apply(doc, colorUtil.getRGB(this.borderRightColor));
                        doc.rect(box.x + box.width - this.borderRightWidth, box.y, this.borderRightWidth, box.height, "F");
                    }
                    if (this.borderBottomWidth > 0 && _drawBorders.bottom) {
                        // inset = this.borderBottomWidth / 2;
                        // doc.setDrawColor.apply(doc, colorUtil.getRGB(this.borderBottomColor));
                        // doc.setLineWidth(this.borderBottomWidth);
                        // doc.line(box.x, box.y + box.height - inset, box.x + box.width, box.y + box.height - inset);
                        doc.setFillColor.apply(doc, colorUtil.getRGB(this.borderBottomColor));
                        doc.rect(box.x, box.y + box.height - this.borderBottomWidth, box.width, this.borderBottomWidth, "F");
                    }
                    if (this.borderLeftWidth > 0 && _drawBorders.left) {
                        // inset = this.borderLeftWidth / 2;
                        // doc.setDrawColor.apply(doc, colorUtil.getRGB(this.borderLeftColor));
                        // doc.setLineWidth(this.borderLeftWidth);
                        // doc.line(box.x + inset, box.y, box.x + inset, box.y + box.height);
                        doc.setFillColor.apply(doc, colorUtil.getRGB(this.borderLeftColor));
                        doc.rect(box.x, box.y, this.borderLeftWidth, box.height, "F");
                    }
                },
                this
            );
        };

        PDFBlock.prototype.draw = function(cursor) {
            var measure = this.calc(cursor),
                box = {
                    x: cursor.x + this.marginLeft,
                    y: cursor.y + this.marginTop,
                    width: this.boxWidth(cursor),
                    height: this.boxHeight(measure._innerHeight),
                };

            var shouldContinue = true;
            if (this.drawHook) {
                var e = {
                    preventDefault: function() {
                        shouldContinue = false;
                    },
                };
                this.drawHook.call(this, e, cursor, box);
                if (!shouldContinue) {
                    return;
                }
            }

            this.drawBackground(cursor, box, measure);
            this.drawBorders(cursor, box, measure);

            var childCursor = this.getChildCursor(cursor),
                measureChild;

            function drawChildren() {
                var i;

                // Absolute Children
                var absoluteChildCursor = {
                    x: cursor.x,
                    y: cursor.y,
                    width: this.boxWidth(cursor),
                    height: this.boxHeight(measure._innerHeight),
                    doc: cursor.doc,
                };

                var ctx;
                var savedFontSize = cursor.doc.getFontSize();
                var savedFont = cursor.doc.getFont();
                if (this.overflowHidden) {
                    var canvas = cursor.doc.canvas;
                    ctx = canvas.getContext("2d");
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(cursor.x, cursor.y, absoluteChildCursor.width, absoluteChildCursor.height);
                    ctx.clip();
                }

                if (measure._columns) {
                    var cl = 0;
                    i = 0;
                    for (var c = 0; c < measure._columns.length; c++) {
                        cl = cl + measure._columns[c];
                        childCursor = this.getChildCursor(cursor);
                        childCursor.x = childCursor.x + (childCursor.width + this.columnGap) * c;
                        for (; i < cl; i++) {
                            measureChild = this.children[i].draw(childCursor);
                            childCursor.y += measureChild.height;
                        }
                    }
                } else {
                    for (i = 0; i < this.children.length; i++) {
                        if (this.children[i].absolute) {
                            this.children[i].draw(absoluteChildCursor);
                        } else {
                            childCursor._firstOfPage = cursor._firstOfPage && i === 0;
                            childCursor._lastOfPage = cursor._lastOfPage && i === this.children.length - 1;

                            measureChild = this.children[i].draw(childCursor);
                            childCursor.y += measureChild.height;
                        }
                    }
                }

                if (ctx) {
                    // cursor.doc.restoreGraphicsState();
                    ctx.restore();
                    cursor.doc.setFontSize(savedFontSize);
                    cursor.doc.setFont(savedFont.fontName, savedFont.fontStyle);
                }
            }
            if (this.role) {
                var a11yOptions = this.a11y || {};
                if (this.a11yBox) {
                    a11yOptions.attr = {
                        O: "/Layout",
                        BBox: cursor.doc.convertBBox(box.x, box.y, box.width, box.height),
                    };
                }
                if (this.a11yAttr) {
                    a11yOptions.attr = this.a11yAttr;
                }
                a11y.structure(cursor, this.role, a11yOptions, drawChildren, this);
            } else {
                drawChildren.call(this);
            }

            var ret = {
                width: this.outerWidth(cursor),
                height: this.outerHeight(measure._innerHeight),
                baseline: measure.baseline,
                firstBaseline: measure.firstBaseline,
                _collapsedWidth: measure._collapsedWidth,
            };

            return ret;
        };

        module.exports = PDFBlock;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/image.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var a11y = require("./a11y");

        function PDFImage(options) {
            options = options || {};
            // TODO: validate the inputs

            this.src = util.getOption(options, "src", null);
            this.width = util.getOption(options, "width", "auto");
            this.height = util.getOption(options, "height", "auto");
            this.srcWidth = util.getOption(options, "srcWidth", null);
            this.srcHeight = util.getOption(options, "srcHeight", null);
            this.align = util.getOption(options, "align", "left");
            this.verticalAlign = util.getOption(options, "align", "top");

            this.role = options.role === "none" ? null : "img";
            this.alt = util.getOption(options, "alt", "");

            if (!this.src) {
                throw new Error("PDF image: src is required");
            }
            if (this.width === "auto" && !this.srcWidth && !this.srcHeight) {
                throw new Error("PDF image: if width is 'auto', then srcWidth and srcHeight are required.");
            }
            if (this.height === "auto" && !this.srcWidth && !this.srcHeight) {
                throw new Error("PDF image: if height is 'auto', then srcWidth and srcHeight are required.");
            }
        }
        PDFImage.prototype.calc = function(cursor) {
            var calcWidth = this.width;
            if (typeof calcWidth.pct === "number") {
                calcWidth = cursor.width * calcWidth.pct;
            }
            var calcHeight = this.height;
            if (typeof calcHeight.pct === "number") {
                calcHeight = cursor.height * calcHeight.pct;
            }
            if (this.width === "auto" && this.height === "auto") {
                calcWidth = this.srcWidth;
                calcHeight = this.srcHeight;
            } else if (this.width === "100%") {
                calcWidth = cursor.width;
                if (this.height === "auto") {
                    calcHeight = calcWidth * this.getRatio();
                }
            } else if (this.width === "auto") {
                calcWidth = calcHeight / this.getRatio();
            } else if (this.height === "auto") {
                calcHeight = calcWidth * this.getRatio();
            }

            return {
                width: calcWidth,
                height: calcHeight,
            };
        };
        PDFImage.prototype.getRatio = function() {
            return this.srcHeight / this.srcWidth;
        };
        PDFImage.prototype.draw = function(cursor) {
            var x = cursor.x,
                y = cursor.y;

            var calc = this.calc(cursor);

            var imgType = "JPEG";
            if (/^data:image\/png;/i.test(this.src)) {
                imgType = "PNG";
            }

            if (this.align === "right") {
                x = cursor.x + cursor.width - calc.width;
            }
            if (this.align === "center") {
                x = cursor.x + (cursor.width - calc.width) / 2;
            }

            if (this.verticalAlign === "bottom") {
                y = cursor.y + cursor.height - calc.height;
            }
            if (this.verticalAlign === "middle") {
                y = cursor.y + (cursor.height - calc.height) / 2;
            }

            if (this.role) {
                a11y.structure(
                    cursor,
                    "img", {
                        alt: this.alt,
                        attr: {
                            O: "/Layout",
                            BBox: cursor.doc.convertBBox(x, y, calc.width, calc.height),
                        },
                    },
                    function() {
                        a11y.marked(
                            cursor,
                            function() {
                                cursor.doc.addImage(this.src, imgType, x, y, calc.width, calc.height);
                            },
                            this
                        );
                    },
                    this
                );
            } else {
                a11y.artifact(
                    cursor,
                    function() {
                        cursor.doc.addImage(this.src, imgType, x, y, calc.width, calc.height);
                    },
                    this
                );
            }

            return {
                width: calc.width,
                height: calc.height,
            };
        };

        module.exports = PDFImage;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/canvas.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var a11y = require("./a11y");

        function PDFCanvas(width, height, alt, drawFunc) {
            this.width = width || "auto";
            this.height = height || 0;

            if (typeof alt === "function") {
                drawFunc = alt;
                alt = "";
            }

            this.alt = alt;
            this.drawFunc = drawFunc;

            // TODO: validate the inputs
        }
        PDFCanvas.prototype.calc = function(cursor) {
            return {
                width: this.width === "auto" ? cursor.width : this.width,
                height: this.height,
            };
        };
        PDFCanvas.prototype.draw = function(cursor) {
            var canvasCursor = {
                x: cursor.x,
                y: cursor.y,
                width: this.width === "auto" ? cursor.width : this.width,
                height: this.height,
                doc: cursor.doc,
            };

            if (this.alt) {
                a11y.structure(
                    cursor,
                    "img", {
                        alt: this.alt,
                        attr: {
                            O: "/Layout",
                            BBox: cursor.doc.convertBBox(
                                canvasCursor.x,
                                canvasCursor.y,
                                canvasCursor.width,
                                canvasCursor.height
                            ),
                        },
                    },
                    function() {
                        a11y.marked(
                            cursor,
                            function() {
                                this.drawFunc.call(this, cursor.doc, canvasCursor);
                            },
                            this
                        );
                    },
                    this
                );
            } else {
                this.drawFunc.call(this, cursor.doc, canvasCursor);
            }

            return {
                width: this.width === "auto" ? cursor.width : this.width,
                height: this.height,
            };
        };

        module.exports = PDFCanvas;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/table.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var common = require("./common");
        var a11y = require("./a11y");

        function PDFRow(options, cells) {
            this.columns = options.columns;
            this.cells = cells || [];
            this.width = options.width;

            this.index = options.index;

            this._next = options.next;
            this._prev = options.prev;

            var that = this;
            this.cells.forEach(function(c, i) {
                c.row = that;
                c.adjCells = {
                    top: options.prev && options.prev[i],
                    bottom: options.next && options.next[i],
                    left: i === 0 ? null : that.cells[i - 1],
                    right: that.cells[i + 1] || null
                };
            });

            // TODO: validate the inputs
        }

        PDFRow.prototype.invalidate = function() {
            this.cells.forEach(function(child) {
                if (typeof child.invalidate === "function") {
                    child.invalidate();
                }
            });
        };

        PDFRow.prototype.draw = function(cursor) {
            var borderLeftSpace,
                borderRightSpace,
                columns,
                borderTopSpace = 0,
                borderBottomSpace = 0;

            if (cursor._columns) {
                borderLeftSpace = cursor._borderLeftSpace;
                borderRightSpace = cursor._borderRightSpace;
                columns = cursor._columns;
            } else {
                borderLeftSpace = cursor._borderLeftSpace = this.cells[0].borderLeftWidth / 2;
                borderRightSpace = cursor._borderRightSpace = this.cells[this.cells.length - 1].borderRightWidth / 2;
                columns = cursor._columns = common.calculateColumns(
                    this.columns,
                    cursor.width - borderLeftSpace - borderRightSpace
                );
            }
            if (!this._prev) {
                borderTopSpace = Math.max.apply(
                    null,
                    this.cells.map(function(c) {
                        return c.borderTopWidth / 2;
                    })
                );
            }
            if (!this._next) {
                borderBottomSpace = Math.max.apply(
                    null,
                    this.cells.map(function(c) {
                        return c.borderBottomWidth / 2;
                    })
                );
            }

            var childCursor = {
                x: cursor.x + borderLeftSpace,
                y: cursor.y + borderTopSpace,
                height: cursor.height - borderTopSpace - borderBottomSpace,
                doc: cursor.doc,
                _rowHeight: cursor._rowHeight,
                _tableRole: cursor._tableRole
            };

            var role = cursor._tableRole === "table" ? "table-row" : null;
            if (this.cells.every(function(cell) {
                    return cell.role === "hidden";
                })) {
                role = "hidden";
            }

            a11y.structure(
                cursor,
                role,
                function() {
                    for (var i = 0; i < this.cells.length; i++) {
                        if (this.cells[i].startRow === this.index) {
                            childCursor.width = columns[i];
                            for (var j = 1; j < this.cells[i].colSpan; j++) {
                                i += 1;
                                childCursor.width += columns[i];
                            }
                            childCursor._rowHeight = cursor._rowHeight;
                            for (var k = 1; k < this.cells[i].rowSpan; k++) {
                                childCursor._rowHeight += cursor._rows[this.index + k];
                            }
                            childCursor._firstOfPage = cursor._firstOfPage;
                            childCursor._lastOfPage = cursor._lastOfPage;
                            this.cells[i].draw(childCursor);
                            childCursor.x += childCursor.width;
                        } else {
                            childCursor.x += columns[i];
                        }
                    }
                },
                this
            );

            return {
                width: cursor.width,
                height: cursor._rowHeight
            };
        };

        PDFRow.prototype.clone = function(newIndex) {
            var oldIndex = this.index;
            var ret = util.extend(Object.create(PDFRow.prototype), this);
            ret.index = newIndex;
            var indexDelta = newIndex - oldIndex;
            ret.cells = this.cells.map(function(cell) {
                var overrides = {
                    row: ret
                };
                if (typeof cell.startRow === "number") {
                    overrides.startRow = cell.startRow + indexDelta;
                }
                return cell.clone(overrides);
            });
            return ret;
        };

        function fixRows(rows) {
            var newRows = rows.map(function(row) {
                return row.reduce(function(newRow, cell) {
                    for (var i = 0; i < cell.colSpan; i++) {
                        newRow.push(cell);
                    }
                    return newRow;
                }, []);
            });
            newRows.forEach(function(row, rowNum) {
                row.forEach(function(cell, cellNum) {
                    if (typeof cell.startRow !== "undefined" && cell.startRow !== rowNum) {
                        return;
                    }

                    var rowSpan = cell.rowSpan;
                    cell.startRow = rowNum;
                    for (var i = 1; i < rowSpan; i++) {
                        newRows[rowNum + i].splice(cellNum, 0, cell);
                    }
                });
            });
            return newRows;
        }

        function PDFTable(options, rows) {
            var that = this;

            rows = fixRows(rows);

            options = options || {};
            this.columns = util.getOption(options, "columns", [1]);
            this.headerRows = util.getOption(options, "headerRows", 0);
            this.width = util.getOption(options, "width", "auto");
            this.rows = (rows || []).map(function(cells, i) {
                return new PDFRow({
                        columns: that.columns,
                        width: that.width,
                        index: i,
                        next: rows[i + 1] || null,
                        prev: i === 0 ? null : rows[i - 1]
                    },
                    cells
                );
            });

            this.role = util.getOption(options, "role", "table");

            this.cache = new util.CalcCache();
        }

        PDFTable.prototype.invalidate = function() {
            this.cache.clear();
            this.rows.forEach(function(child) {
                if (typeof child.invalidate === "function") {
                    child.invalidate();
                }
            });
        };

        function hashCursor(cursor) {
            return cursor.width + !!cursor._firstOfPage;
        }

        function rowCalc(cursor) {
            var borderLeftSpace,
                borderRightSpace,
                columns,
                borderTopSpace = 0,
                borderBottomSpace = 0;

            if (cursor._columns) {
                borderLeftSpace = cursor._borderLeftSpace;
                borderRightSpace = cursor._borderRightSpace;
                columns = cursor._columns;
            } else {
                borderLeftSpace = cursor._borderLeftSpace = this.cells[0].borderLeftWidth / 2;
                borderRightSpace = cursor._borderRightSpace = this.cells[this.cells.length - 1].borderRightWidth / 2;
                columns = cursor._columns = common.calculateColumns(
                    this.columns,
                    cursor.width - borderLeftSpace - borderRightSpace
                );
            }
            if (!this._prev) {
                borderTopSpace = Math.max.apply(
                    null,
                    this.cells.map(function(c) {
                        return c.borderTopWidth / 2;
                    })
                );
            }
            if (!this._next) {
                borderBottomSpace = Math.max.apply(
                    null,
                    this.cells.map(function(c) {
                        return c.borderBottomWidth / 2;
                    })
                );
            }

            var childCursor = {
                    x: cursor.x + borderLeftSpace,
                    y: cursor.y + borderTopSpace,
                    height: cursor.height - borderTopSpace - borderBottomSpace,
                    doc: cursor.doc
                },
                calcHeight = 0;

            for (var i = 0; i < this.cells.length; i++) {
                if (this.cells[i].rowSpan === 1) {
                    childCursor.width = columns[i];
                    for (var j = 1; j < this.cells[i].colSpan; j++) {
                        i += 1;
                        childCursor.width += columns[i];
                    }
                    var measure = this.cells[i].calc(childCursor);
                    calcHeight = Math.max(calcHeight, measure.height);
                }
                childCursor.x += columns[i];
            }

            return {
                width: cursor.width,
                height: calcHeight
            };
        }

        PDFTable.prototype.determineColumnsWidths = function(cursor) {
            var row = this.originalRows ? this.originalRows[0] : this.rows[0];
            var borderLeftSpace = (cursor._borderLeftSpace = row.cells[0].borderLeftWidth / 2);
            var borderRightSpace = (cursor._borderRightSpace = row.cells[row.cells.length - 1].borderRightWidth / 2);
            cursor._columns = common.calculateColumns(row.columns, cursor.width - borderLeftSpace - borderRightSpace);
        };

        PDFTable.prototype.getRowHeights = function(cursor) {
            var childCursor = {
                x: cursor.x,
                y: cursor.y,
                width: this.width === "auto" ? cursor.width : this.width,
                height: cursor.height,
                doc: cursor.doc
            };
            this.determineColumnsWidths(childCursor);

            var rows = this.rows;
            if (this._headerRows && (this._isFirstSplit || cursor._firstOfPage)) {
                rows = this._headerRows.concat(rows);
            }

            var rowHeights = rows.map(function(row) {
                return rowCalc.call(row, childCursor).height;
            });
            var numRows = rows.length;
            rows.forEach(function(row, rowNum) {
                childCursor._firstOfPage = cursor._firstOfPage && rowNum === 0;
                childCursor._lastOfPage = cursor._lastOfPage && rowNum === numRows - 1;

                row.cells.forEach(function(cell, cellNum) {
                    if (cellNum > 0 && cell === row.cells[cellNum - 1]) {
                        return;
                    }
                    var measure,
                        spanHeight = 0,
                        d,
                        spanHeights = [],
                        tmpHeight;
                    if (cell.rowSpan > 1 && cell.startRow === rowNum) {
                        for (var i = 0; i < cell.rowSpan; i++) {
                            tmpHeight = rowHeights[rowNum + i];
                            spanHeights.push(tmpHeight);
                            spanHeight += tmpHeight;
                        }
                        childCursor.width = childCursor._columns[cellNum];
                        for (var j = 1; j < cell.colSpan; j++) {
                            childCursor.width += childCursor._columns[cellNum + j];
                        }
                        measure = cell.calc(childCursor);
                        d = measure.height - spanHeight;
                        if (d > 0) {
                            spanHeights.forEach(function(h, i) {
                                rowHeights[rowNum + i] += Math.ceil(d * (h / spanHeight));
                            });
                        }
                    }
                });
            });
            cursor._columns = childCursor._columns;
            return rowHeights;
        };

        PDFTable.prototype.calc = function(cursor) {
            if (this.cache.has(hashCursor(cursor))) {
                return this.cache.get(hashCursor(cursor));
            }

            var rowHeights = this.getRowHeights(cursor);

            var ret = {
                width: cursor.width,
                height: rowHeights.reduce(function(a, b) {
                    return a + b;
                })
            };
            this.cache.set(hashCursor(cursor), ret);
            return ret;
        };

        PDFTable.prototype.draw = function(cursor) {
            var rowHeights = this.getRowHeights(cursor);

            var rowCursor = {
                x: cursor.x,
                y: cursor.y,
                width: this.width === "auto" ? cursor.width : this.width,
                height: cursor.height,
                _rows: rowHeights,
                doc: cursor.doc,
                _tableRole: this.role
            };

            var rows = this.rows;
            if (this._headerRows && (this._isFirstSplit || cursor._firstOfPage)) {
                rows = this._headerRows.concat(rows);
            }

            a11y.structure(
                cursor,
                this.role,
                function() {
                    for (var i = 0; i < rows.length; i++) {
                        rowCursor._rowHeight = rowHeights[i];
                        rowCursor._firstOfPage = cursor._firstOfPage && i === 0;
                        rowCursor._lastOfPage = cursor._lastOfPage && i === rows.length - 1;
                        rows[i].draw(rowCursor);
                        rowCursor.y += rowHeights[i];
                    }
                },
                this
            );

            var ret = {
                width: cursor.width,
                height: rowHeights.reduce(function(a, b) {
                    return a + b;
                })
            };
            return ret;
        };

        PDFTable.prototype.split = function() {
            this._headerRows = this.rows.slice(0, this.headerRows || 0);

            var maxRowSpans = this.rows.map(function(row, rowIndex) {
                return Math.max.apply(
                    null,
                    row.cells.map(function(cell) {
                        return cell.startRow === rowIndex ? cell.rowSpan : 0;
                    })
                );
            });

            var splitRows = [];
            for (var i = this.headerRows || 0; i < maxRowSpans.length; i++) {
                var newSplit = [];
                for (var j = 0; j < maxRowSpans[i]; j++) {
                    if (j !== 0) {
                        i++;
                    }
                    newSplit.push(this.rows[i]);
                }
                splitRows.push(newSplit);
            }

            var _this = this;
            splitRows = splitRows.map(function(rows, i) {
                var ret = _this.cloneWithRows(rows);
                if (i === 0) {
                    ret._isFirstSplit = true;
                }
                return ret;
            });
            return splitRows;
        };

        PDFTable.prototype.cloneWithRows = function(rows) {
            var ret = util.extend(Object.create(PDFTable.prototype), this);
            ret.originalRows = ret.rows;
            ret.rows = rows.map(function(row, i) {
                return row.clone(i);
            });
            ret.cache = new util.CalcCache();
            return ret;
        };

        module.exports = PDFTable;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/inline-block.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var PDFBlock = require("./block");

        function PDFInlineBlock(options, children) {
            PDFBlock.call(this, options, children);
            this.verticalAlign = util.getOption(options, "verticalAlign", "baseline");

            // if (typeof (this.width) !== 'number') throw new Error("Inline blocks must have defined width.");
        }
        util.inherits(PDFInlineBlock, PDFBlock);

        function hashCursor(cursor) {
            return cursor.width;
        }

        PDFInlineBlock.prototype.boxWidth = function(cursor) {
            if (this.width === "auto") {
                return cursor.width;
            } else {
                return this.width;
            }
        };

        PDFInlineBlock.prototype.calc = function(cursor) {
            var cacheKey = hashCursor(cursor);
            if (this.cache.has(cacheKey)) {
                return this.cache.get(cacheKey);
            }
            var blockMeasure = PDFBlock.prototype.calc.call(this, cursor);

            if (this.width === "auto" && blockMeasure._collapsedWidth < blockMeasure.width) {
                var newCursor = util.extend({}, cursor, {
                    width: blockMeasure._collapsedWidth
                });
                var ret = PDFBlock.prototype.calc.call(this, newCursor);
                this.cache.set(cacheKey, ret);
                return ret;
            }

            this.cache.set(cacheKey, blockMeasure);
            return blockMeasure;
        };

        PDFInlineBlock.prototype.draw = function(cursor) {
            if (this.width === "auto") {
                var measure = this.calc(cursor);
                cursor = util.extend({}, cursor, {
                    width: measure._collapsedWidth
                });
            }
            return PDFBlock.prototype.draw.call(this, cursor);
        };

        PDFInlineBlock.prototype.isInlineBlock = function() {
            return true;
        };

        module.exports = PDFInlineBlock;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/table-cell.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var PDFBlock = require("./block");
        var util = require("./util");

        var SCOPE_MAP = {
            row: "/Row",
            col: "/Column",
            both: "/Both"
        };

        function PDFTableCell(options, children) {
            PDFBlock.call(this, options, children);

            this.verticalAlign = util.getOption(options, "verticalAlign", "auto");
            this.colSpan = util.getOption(options, "colSpan", 1);
            this.rowSpan = util.getOption(options, "rowSpan", 1);

            this.scope = util.getOption(options, "scope", null);
        }
        util.inherits(PDFTableCell, PDFBlock);

        PDFTableCell.prototype.fixBorders = function() {
            if (!this.adjCells) {
                throw new Error("Something went wrong");
            }

            var adjCells = this.adjCells;

            if (adjCells.left && adjCells.left.borderRightWidth >= this.borderLeftWidth) {
                this.borderLeftWidth = adjCells.left.borderRightWidth;
                this.borderLeftColor = adjCells.left.borderRightColor;
            }
            if (adjCells.right && adjCells.right.borderLeftWidth > this.borderRightWidth) {
                this.borderRightWidth = adjCells.right.borderLeftWidth;
                this.borderRightColor = adjCells.right.borderLeftColor;
            }
            if (adjCells.top && adjCells.top.borderBottomWidth >= this.borderTopWidth) {
                this.borderTopWidth = adjCells.top.borderBottomWidth;
                this.borderTopColor = adjCells.top.borderBottomColor;
            }
            if (adjCells.bottom && adjCells.bottom.borderTopWidth > this.borderBottomWidth) {
                this.borderBottomWidth = adjCells.bottom.borderTopWidth;
                this.borderBottomColor = adjCells.bottom.borderTopColor;
            }
        };

        PDFTableCell.prototype.fixedCursor = function(cursor) {
            this.fixBorders();
            return {
                x: cursor.x - this.borderLeftWidth / 2,
                y: cursor.y - this.borderTopWidth / 2,
                width: cursor.width + this.borderLeftWidth / 2 + this.borderRightWidth / 2,
                height: cursor.height + this.borderTopWidth / 2 + this.borderBottomWidth / 2,
                doc: cursor.doc,
                _drawBorders: {
                    top: true,
                    left: true,
                    right: !this.adjCells.right,
                    bottom: !this.adjCells.bottom || cursor._lastOfPage
                }
            };
        };

        PDFTableCell.prototype.calc = function(cursor) {
            return PDFBlock.prototype.calc.call(this, this.fixedCursor(cursor));
        };

        PDFTableCell.prototype.draw = function(cursor) {
            var _origPaddingTop = this.paddingTop,
                _origHeight = this.height,
                measureCell = this.calc(cursor),
                extra = Math.max(0, cursor._rowHeight - measureCell._innerHeight - _origPaddingTop - this.paddingBottom);

            if (this.verticalAlign === "middle") {
                this.paddingTop = _origPaddingTop + extra / 2;
            } else if (this.verticalAlign === "bottom") {
                this.paddingTop = _origPaddingTop + extra;
            }
            this.height = cursor._rowHeight;

            if (cursor._tableRole !== "table" && (this.role === "table-cell" || this.role === "table-heading")) {
                this.role = "none";
            }
            var a11yAttr = {};
            if (this.role === "table-heading" && this.scope && SCOPE_MAP[this.scope]) {
                a11yAttr.Scope = SCOPE_MAP[this.scope];
            }
            if (this.colSpan > 1) {
                a11yAttr.ColSpan = this.colSpan;
            }
            if (this.rowSpan > 1) {
                a11yAttr.RowSpan = this.rowSpan;
            }

            if (Object.keys(a11yAttr).length) {
                a11yAttr.O = "/Table";
                this.a11yAttr = a11yAttr;
            }

            var ret = PDFBlock.prototype.draw.call(this, this.fixedCursor(cursor));
            this.paddingTop = _origPaddingTop;
            this.height = _origHeight;
            return ret;
        };

        module.exports = PDFTableCell;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/list-item.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var PDFBlock = require("./block");
        var util = require("./util");
        var PDFText = require("./text");
        var colorUtil = require("./colors");
        var a11y = require("./a11y");

        function PDFListItem(options, children) {
            PDFBlock.call(this, options, children);

            this.markerText = util.getOption(options, "markerText", "\u2022");
            this.size = util.getOption(options, "size", 16);
            this.font = util.getOption(options, "font", "helvetica").toLowerCase();
            this.color = util.getOption(options, "color", "black");
            this.ascender = 0.75; // TODO: Fix this. This is specific to Helvetica
        }
        util.inherits(PDFListItem, PDFBlock);

        PDFListItem.prototype.draw = function(cursor) {
            var measure = this.calc(cursor);

            if (!measure.firstBaseline) {
                this.children.unshift(new PDFText({
                    size: this.size,
                    font: this.font
                }, " "));
                this.cache.clear();
                measure = this.calc(cursor);
            }

            var ret;

            function drawFn() {
                var saveRole = this.role;
                cursor._ignoreA11y = false;

                var space = (this.size * this.ascender * 2) / 3;
                var textWidth = cursor.doc.getStringUnitWidth(this.markerText, {
                    kerning: []
                }) * this.size;

                function drawLabel() {
                    a11y.marked(
                        cursor,
                        function() {
                            cursor.doc.setFont(this.font, "normal");
                            cursor.doc.setFontSize(this.size);
                            cursor.doc.setTextColor.apply(cursor.doc, colorUtil.getRGB(this.color));
                            cursor.doc.text(this.markerText, cursor.x - (space + textWidth), cursor.y + measure.firstBaseline);
                        },
                        this
                    );
                }
                if (!this.role || this.role === "list-item") {
                    a11y.structure(cursor, "list-label", drawLabel, this);
                } else {
                    drawLabel.call(this);
                }

                this.role = "list-body";
                ret = PDFBlock.prototype.draw.call(this, cursor);
                this.role = saveRole;
            }
            if (!this.role || this.role === "list-item") {
                a11y.structure(cursor, "list-item", drawFn, this);
            } else {
                drawFn.call(this);
            }

            return ret;
        };

        module.exports = PDFListItem;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/section.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var jsPDF = require("jspdf");
        var util = require("./util");
        var PDFBlock = require("./block");
        var pageFormats = require("./pageSizes");

        function PDFSectionContent(options) {
            options = options || {};
            this.verticalAlign = util.getOption(options, "verticalAlign", "top");
            this.verticalAlignFirst = util.getOption(options, "verticalAlignFirst", this.verticalAlign);
        }

        PDFSectionContent._listeners = [];
        PDFSectionContent.addListener = function(cb) {
            PDFSectionContent._listeners.push(cb);
        };
        PDFSectionContent.removeListener = function(cb) {
            PDFSectionContent._listeners = PDFSectionContent._listeners.filter(function(listener) {
                return listener !== cb;
            });
        };
        PDFSectionContent.triggerListeners = function() {
            var args = Array.prototype.slice.call(arguments, 0);
            var ret, listener;
            for (var i = 0; i < PDFSectionContent._listeners.length; i++) {
                listener = PDFSectionContent._listeners[i];
                if (typeof listener === "function") {
                    ret = listener.apply(null, args);
                }
                if (typeof ret !== "undefined") {
                    return ret;
                }
            }
        };

        PDFSectionContent.prototype.calc = function(cursor) {
            return PDFSectionContent.triggerListeners(cursor);
        };
        PDFSectionContent.prototype.draw = function(cursor) {
            var drawCursor = util.extend({}, cursor, {
                __sectionVerticalAlign: this.verticalAlign,
                __sectionVerticalAlignFirst: this.verticalAlignFirst
            });
            return PDFSectionContent.triggerListeners(drawCursor);
        };

        function PDFSection(options, template, content) {
            options = options || {};

            this.format = util.getOption(options, "format", "letter");
            this.orientation = util.getOption(options, "orientation", "portrait").toLowerCase();

            if (Array.isArray(this.format)) {
                this.pageWidth = this.format[0];
                this.pageHeight = this.format[1];
            } else if (typeof this.format === "string") {
                this.pageWidth = pageFormats[this.format][0];
                this.pageHeight = pageFormats[this.format][1];
            }
            if (isNaN(this.pageWidth) || isNaN(this.pageHeight)) {
                throw new Error('PDFSection: "' + this.format + '" is an invalid format.');
            }

            if (this.orientation === "landscape" && this.pageWidth < this.pageHeight) {
                var tmpWidth = this.pageWidth;
                this.pageWidth = this.pageHeight;
                this.pageHeight = tmpWidth;
            }

            if (!(template instanceof PDFBlock)) {
                throw new TypeError("PDFSection: the template must be a block.");
            }
            if (!(content instanceof PDFBlock)) {
                throw new TypeError("PDFSection: the content must be a block.");
            }

            this.template = template;
            this.content = content;
        }
        PDFSection.SectionContent = PDFSectionContent;

        PDFSection.prototype.getContentCursor = function(cursor) {
            var ret;

            function cb(cursor) {
                ret = cursor;
                return {
                    width: 0,
                    height: 0
                };
            }
            PDFSectionContent.addListener(cb);

            this.template.invalidate();
            this.template.calc(cursor);
            PDFSectionContent.removeListener(cb);

            return util.extend({}, ret, {
                _firstOfPage: true,
                _lastOfPage: true
            });
        };

        PDFSection.prototype.getTemplateCursor = function(doc) {
            return {
                x: 0,
                y: 0,
                width: this.pageWidth,
                height: this.pageHeight,
                doc: doc
            };
        };

        PDFSection.prototype.getPages = function(doc) {
            var cursor = this.getTemplateCursor(doc);
            var contentCursor = this.getContentCursor(cursor);

            return this.content.splitToHeight(contentCursor);
        };

        PDFSection.prototype.getNumberOfPages = function(doc) {
            this._splitContents = this.getPages(doc);
            return this._splitContents.length;
        };

        PDFSection.prototype.draw = function(doc, skipPage) {
            if (!doc) {
                skipPage = true;
                doc = new jsPDF(this.orientation, "pt", [this.pageWidth, this.pageHeight]);
            }

            var splitContents = this._splitContents || this.getPages(doc);

            splitContents.forEach(function(content, i) {
                function cb(cursor) {
                    var contentCursor = util.extend({}, cursor, {
                        _firstOfPage: true,
                        _lastOfPage: true
                    });
                    var contentCalc;
                    var vAlign = i === 0 ? contentCursor.__sectionVerticalAlignFirst : contentCursor.__sectionVerticalAlign;
                    if (vAlign === "bottom") {
                        contentCalc = content.calc(contentCursor);
                        contentCursor.y = contentCursor.y + contentCursor.height - contentCalc.height;
                    }
                    if (vAlign === "middle") {
                        contentCalc = content.calc(contentCursor);
                        contentCursor.y = contentCursor.y + contentCursor.height / 2 - contentCalc.height / 2;
                    }
                    return content.draw(contentCursor);
                }
                PDFSectionContent.addListener(cb);

                if (!skipPage) {
                    doc.addPage([this.pageWidth, this.pageHeight]);
                }
                skipPage = false;
                var cursor = this.getTemplateCursor(doc);

                this.template.draw(cursor);
                PDFSectionContent.removeListener(cb);
            }, this);

            return doc;
        };

        module.exports = PDFSection;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/a11y.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");

        var roleMap = {
            none: null,
            span: "Span",
            p: "P",
            h: "H",
            h1: "H1",
            h2: "H2",
            h3: "H3",
            h4: "H4",
            h5: "H5",
            h6: "H6",
            h7: "H7",
            list: "L",
            "list-item": "LI",
            "list-label": "Lbl",
            "list-body": "LBody",
            table: "Table",
            "table-row": "TR",
            "table-cell": "TD",
            "table-heading": "TH",
            section: "Sect",
            "block-quote": "BlockQuote",
            caption: "Caption",
            toc: "TOC",
            "toc-item": "TOCI",
            quote: "Quote",
            note: "Note",
            ref: "Reference",
            code: "Code",
            link: "Link",
            annotation: "Annot",
            img: "Figure",
            "page-header": "page-header",
            "page-footer": "page-footer",
            hidden: "hidden"
        };

        function hasA11y(doc) {
            if (typeof doc.structElem !== "function") {
                return false;
            }
            return doc.__a11yStructParent !== "hidden";
        }

        // function text(cursor, role, fn, thisObj) {
        //  var doc = cursor.doc;
        //  if (!hasA11y(doc)) {
        //      return fn.call(thisObj || null);
        //  }
        //  var mappedRole = roleMap[role] || "P";
        //
        //     var ret;
        //  doc.structElem(mappedRole, function () {
        //      doc.markedContent(function () {
        //          ret = fn.call(thisObj || null);
        //      });
        //  });
        //     return ret;
        // }

        function marked(cursor, fn, thisObj) {
            var doc = cursor.doc;
            if (!hasA11y(doc)) {
                return fn.call(thisObj || null);
            }

            var ret;
            doc.markedContent(function() {
                ret = fn.call(thisObj || null);
            });
            return ret;
        }

        function link(cursor, x, y, w, h, options) {
            var doc = cursor.doc;
            if (!hasA11y(doc)) {
                doc.link(x, y, w, h, options);
            } else {
                doc.a11yLink(x, y, w, h, options);
            }
        }

        function structure(cursor, role, options, fn, thisObj) {
            var doc = cursor.doc;
            if (typeof options === "function") {
                thisObj = fn;
                fn = options;
                options = null;
            }
            var mappedRole = role && roleMap[role];
            if (!hasA11y(doc) || !mappedRole) {
                return fn.call(thisObj || null);
            }
            options = util.cloneObj(options || {});
            options.type = mappedRole;

            var ret;
            if (mappedRole === "hidden") {
                doc.__a11yStructStack = (doc.__a11yStructStack || []).concat(doc.__a11yStructParent);
                doc.__a11yStructParent = "hidden";
                doc.artifact(function() {
                    ret = fn.call(thisObj || null);
                });
                doc.__a11yStructParent = doc.__a11yStructStack.pop();
            } else if (mappedRole === "page-header" || mappedRole === "page-footer") {
                var properties = {
                    type: "Pagination",
                    subtype: mappedRole === "page-header" ? "Header" : "Footer"
                };
                doc.__a11yStructStack = (doc.__a11yStructStack || []).concat(doc.__a11yStructParent);
                doc.__a11yStructParent = "hidden";
                doc.artifactWithProperties(properties, function() {
                    ret = fn.call(thisObj || null);
                });
                doc.__a11yStructParent = doc.__a11yStructStack.pop();
            } else {
                doc.structElem(options, function() {
                    doc.__a11yStructStack = (doc.__a11yStructStack || []).concat(doc.__a11yStructParent);
                    doc.__a11yStructParent = options;
                    ret = fn.call(thisObj || null);
                    doc.__a11yStructParent = doc.__a11yStructStack.pop();
                });
            }
            return ret;
        }

        function artifact(cursor, fn, thisObj) {
            var doc = cursor.doc;
            if (!hasA11y(doc)) {
                return fn.call(thisObj || null);
            }

            var ret;
            doc.artifact(function() {
                ret = fn.call(thisObj || null);
            });
            return ret;
        }

        module.exports = {
            marked: marked,
            link: link,
            structure: structure,
            artifact: artifact
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/base/common.js", ['require', 'exports', 'module'], function(require, exports, module) {
        function calculateColumns(arr, width) {
            var autoColumn = -1,
                flexColumns = [],
                flexUnits = 0,
                widthUsed = 0,
                ret = [],
                i;

            for (i = 0; i < arr.length; i++) {
                var w;

                if (typeof arr[i] === "object" && arr[i].unit) {
                    if (arr[i].unit === "fr") {
                        if (autoColumn > -1) {
                            throw new Error("Can't mix 'fr' units and 'auto'.");
                        }
                        w = null;
                        flexColumns.push(i);
                        flexUnits += arr[i].value;
                    }
                    if (arr[i].unit === "pt") {
                        w = arr[i].value;
                    }
                    if (arr[i].unit === "pct") {
                        w = (arr[i].value * width) / 100;
                    }
                } else if (arr[i] === "auto") {
                    if (flexColumns.length) {
                        throw new Error("Can't mix 'fr' units and 'auto'.");
                    }
                    if (autoColumn > -1) {
                        throw new Error("Only one column can be auto");
                    }

                    autoColumn = i;
                    w = null;
                } else if (arr[i] >= 0 && arr[i] <= 1) {
                    w = arr[i] * width;
                } else {
                    w = arr[i];
                }
                widthUsed += w;
                ret.push(w);
            }

            if (autoColumn > -1) {
                ret[autoColumn] = width - widthUsed;
            }
            if (flexColumns.length) {
                for (i = 0; i < flexColumns.length; i += 1) {
                    ret[flexColumns[i]] = (arr[flexColumns[i]].value / flexUnits) * (width - widthUsed);
                }
            }

            return ret;
        }

        module.exports = {
            calculateColumns: calculateColumns
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/base/columns.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var common = require("./common");

        function PDFColumns(options, children) {
            options = options || {};
            this.children = children || [];

            // TODO: validate the inputs

            this.columns = util.getOption(options, "columns", [1]);
            this.height = 0;

            this.cache = new util.CalcCache();
        }

        PDFColumns.prototype.invalidate = function() {
            this.cache.clear();
            this.children.forEach(function(child) {
                if (typeof child.invalidate === "function") {
                    child.invalidate();
                }
            });
        };

        function hashCursor(cursor) {
            return cursor.width;
        }

        PDFColumns.prototype.calc = function(cursor) {
            if (this.cache.has(hashCursor(cursor))) {
                return this.cache.get(hashCursor(cursor));
            }

            var columns = common.calculateColumns(this.columns, cursor.width),
                childCursor = {
                    x: cursor.x,
                    y: cursor.y,
                    height: cursor.height,
                    doc: cursor.doc
                },
                calcHeight = 0;

            for (var i = 0; i < this.children.length; i++) {
                childCursor.width = columns[i];
                var measure = this.children[i].calc(childCursor);
                calcHeight = Math.max(calcHeight, measure.height);
                childCursor.x += childCursor.width;
            }

            var ret = {
                width: cursor.width,
                height: calcHeight
            };
            this.cache.set(hashCursor(cursor), ret);
            return ret;
        };
        PDFColumns.prototype.draw = function(cursor) {
            var columns = common.calculateColumns(this.columns, cursor.width),
                childCursor = {
                    x: cursor.x,
                    y: cursor.y,
                    height: cursor.height,
                    doc: cursor.doc
                },
                calcHeight = 0;

            for (var i = 0; i < this.children.length; i++) {
                childCursor.width = columns[i];
                var measure = this.children[i].draw(childCursor);
                calcHeight = Math.max(calcHeight, measure.height);
                childCursor.x += childCursor.width;
            }

            return {
                width: cursor.width,
                height: calcHeight
            };
        };

        module.exports = PDFColumns;

    });
    define("@rmlibrary/event-emitter", ["@rmlibrary/event-emitter/src/index.js"], function(d) {
        return d;
    });
    define("@rmlibrary/event-emitter/src/index.js", function(require, exports, module) {
        var EventEmitter = /** @class */ (function() {
            function EventEmitter() {
                this.handlers = {};
            }
            /**
             * Trigger any event handlers for the given event type
             * @param evtName   The type of event
             * @param args      Arguments to pass to the event handlers
             */
            EventEmitter.prototype.trigger = function(type, arg) {
                var handlers = this.getHandlers(type);
                if (!Array.isArray(handlers)) {
                    return;
                }
                for (var _i = 0, handlers_1 = handlers; _i < handlers_1.length; _i++) {
                    var handler = handlers_1[_i];
                    if (typeof handler === "function") {
                        handler(arg);
                    }
                }
                return this;
            };
            /**
             * Attach an event listener for the given event type.
             * @param type      The type of event.
             * @param handler   The handler function to run when the event triggers.
             */
            EventEmitter.prototype.on = function(type, handler) {
                var handlers = this.getHandlers(type);
                if (!handlers) {
                    this.handlers[type] = [];
                }
                this.addHandler(type, handler);
                return this;
            };
            /**
             * Remove previously added event listeners.
             * @param type      The type of event.
             * @param handler   The handler that should be removed. If not provided, then remove handlers for this event type.
             */
            EventEmitter.prototype.off = function(type, handler) {
                if (!handler) {
                    this.clearAllHandlers(type);
                } else {
                    var handlers = this.getHandlers(type);
                    for (var i = handlers.length - 1; i >= 0; i--) {
                        if (handlers[i] === handler) {
                            handlers.splice(i, 1);
                        }
                    }
                }
                return this;
            };
            EventEmitter.prototype.getHandlers = function(type) {
                return this.handlers[type];
            };
            EventEmitter.prototype.addHandler = function(type, handler) {
                if (!this.handlers[type]) {
                    this.handlers[type] = [];
                }
                this.handlers[type].push(handler);
            };
            EventEmitter.prototype.clearAllHandlers = function(type) {
                this.handlers[type] = [];
            };
            return EventEmitter;
        }());

        var DEFAULT_EXPORT = EventEmitter;
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9pbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUFBO1FBQ1ksYUFBUSxHQUFxRCxFQUFFLENBQUM7SUErRDVFLENBQUM7SUE3REc7Ozs7T0FJRztJQUNJLDhCQUFPLEdBQWQsVUFBa0MsSUFBTyxFQUFFLEdBQVM7UUFDaEQsSUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN4QyxJQUFJLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsRUFBRTtZQUMxQixPQUFPO1NBQ1Y7UUFFRCxLQUFzQixVQUFRLEVBQVIscUJBQVEsRUFBUixzQkFBUSxFQUFSLElBQVEsRUFBRTtZQUEzQixJQUFNLE9BQU8saUJBQUE7WUFDZCxJQUFJLE9BQU8sT0FBTyxLQUFLLFVBQVU7Z0JBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1NBQ25EO1FBRUQsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUVEOzs7O09BSUc7SUFDSSx5QkFBRSxHQUFULFVBQTZCLElBQU8sRUFBRSxPQUE0QjtRQUM5RCxJQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ3hDLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDWCxJQUFJLENBQUMsUUFBUSxDQUFDLElBQWMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztTQUN0QztRQUNELElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxFQUFFLE9BQU8sQ0FBQyxDQUFDO1FBQy9CLE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFFRDs7OztPQUlHO0lBQ0ksMEJBQUcsR0FBVixVQUE4QixJQUFPLEVBQUUsT0FBNkI7UUFDaEUsSUFBSSxDQUFDLE9BQU8sRUFBRTtZQUNWLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsQ0FBQztTQUMvQjthQUFNO1lBQ0gsSUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUN4QyxLQUFLLElBQUksQ0FBQyxHQUFHLFFBQVEsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQzNDLElBQUksUUFBUSxDQUFDLENBQUMsQ0FBQyxLQUFLLE9BQU8sRUFBRTtvQkFDekIsUUFBUSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7aUJBQ3pCO2FBQ0o7U0FDSjtRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFFTyxrQ0FBVyxHQUFuQixVQUF1QyxJQUFPO1FBQzFDLE9BQU8sSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFjLENBQUMsQ0FBQztJQUN6QyxDQUFDO0lBQ08saUNBQVUsR0FBbEIsVUFBc0MsSUFBTyxFQUFFLE9BQTRCO1FBQ3ZFLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLElBQWMsQ0FBQztZQUFFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBYyxDQUFDLEdBQUcsRUFBRSxDQUFDO1FBQ3ZFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBYyxDQUFDLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ2hELENBQUM7SUFDTyx1Q0FBZ0IsR0FBeEIsVUFBNEMsSUFBTztRQUMvQyxJQUFJLENBQUMsUUFBUSxDQUFDLElBQWMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztJQUN2QyxDQUFDO0lBQ0wsbUJBQUM7QUFBRCxDQWhFQSxBQWdFQyxJQUFBOztBQUVELGVBQWUsWUFBWSxDQUFDIiwiZmlsZSI6InNyYy9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjbGFzcyBFdmVudEVtaXR0ZXI8VD4ge1xyXG4gICAgcHJpdmF0ZSBoYW5kbGVyczogeyBba2V5OiBzdHJpbmddOiAoKGFyZzogVFtrZXlvZiBUXSkgPT4gdm9pZClbXSB9ID0ge307XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBUcmlnZ2VyIGFueSBldmVudCBoYW5kbGVycyBmb3IgdGhlIGdpdmVuIGV2ZW50IHR5cGVcclxuICAgICAqIEBwYXJhbSBldnROYW1lICAgVGhlIHR5cGUgb2YgZXZlbnRcclxuICAgICAqIEBwYXJhbSBhcmdzICAgICAgQXJndW1lbnRzIHRvIHBhc3MgdG8gdGhlIGV2ZW50IGhhbmRsZXJzXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyB0cmlnZ2VyPEsgZXh0ZW5kcyBrZXlvZiBUPih0eXBlOiBLLCBhcmc6IFRbS10pOiB0aGlzIHtcclxuICAgICAgICBjb25zdCBoYW5kbGVycyA9IHRoaXMuZ2V0SGFuZGxlcnModHlwZSk7XHJcbiAgICAgICAgaWYgKCFBcnJheS5pc0FycmF5KGhhbmRsZXJzKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGNvbnN0IGhhbmRsZXIgb2YgaGFuZGxlcnMpIHtcclxuICAgICAgICAgICAgaWYgKHR5cGVvZiBoYW5kbGVyID09PSBcImZ1bmN0aW9uXCIpIGhhbmRsZXIoYXJnKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiB0aGlzO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogQXR0YWNoIGFuIGV2ZW50IGxpc3RlbmVyIGZvciB0aGUgZ2l2ZW4gZXZlbnQgdHlwZS5cclxuICAgICAqIEBwYXJhbSB0eXBlICAgICAgVGhlIHR5cGUgb2YgZXZlbnQuXHJcbiAgICAgKiBAcGFyYW0gaGFuZGxlciAgIFRoZSBoYW5kbGVyIGZ1bmN0aW9uIHRvIHJ1biB3aGVuIHRoZSBldmVudCB0cmlnZ2Vycy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIG9uPEsgZXh0ZW5kcyBrZXlvZiBUPih0eXBlOiBLLCBoYW5kbGVyOiAoYXJnOiBUW0tdKSA9PiB2b2lkKTogdGhpcyB7XHJcbiAgICAgICAgY29uc3QgaGFuZGxlcnMgPSB0aGlzLmdldEhhbmRsZXJzKHR5cGUpO1xyXG4gICAgICAgIGlmICghaGFuZGxlcnMpIHtcclxuICAgICAgICAgICAgdGhpcy5oYW5kbGVyc1t0eXBlIGFzIHN0cmluZ10gPSBbXTtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5hZGRIYW5kbGVyKHR5cGUsIGhhbmRsZXIpO1xyXG4gICAgICAgIHJldHVybiB0aGlzO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogUmVtb3ZlIHByZXZpb3VzbHkgYWRkZWQgZXZlbnQgbGlzdGVuZXJzLlxyXG4gICAgICogQHBhcmFtIHR5cGUgICAgICBUaGUgdHlwZSBvZiBldmVudC5cclxuICAgICAqIEBwYXJhbSBoYW5kbGVyICAgVGhlIGhhbmRsZXIgdGhhdCBzaG91bGQgYmUgcmVtb3ZlZC4gSWYgbm90IHByb3ZpZGVkLCB0aGVuIHJlbW92ZSBoYW5kbGVycyBmb3IgdGhpcyBldmVudCB0eXBlLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgb2ZmPEsgZXh0ZW5kcyBrZXlvZiBUPih0eXBlOiBLLCBoYW5kbGVyPzogKGFyZzogVFtLXSkgPT4gdm9pZCk6IHRoaXMge1xyXG4gICAgICAgIGlmICghaGFuZGxlcikge1xyXG4gICAgICAgICAgICB0aGlzLmNsZWFyQWxsSGFuZGxlcnModHlwZSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgY29uc3QgaGFuZGxlcnMgPSB0aGlzLmdldEhhbmRsZXJzKHR5cGUpO1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gaGFuZGxlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcclxuICAgICAgICAgICAgICAgIGlmIChoYW5kbGVyc1tpXSA9PT0gaGFuZGxlcikge1xyXG4gICAgICAgICAgICAgICAgICAgIGhhbmRsZXJzLnNwbGljZShpLCAxKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gdGhpcztcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGdldEhhbmRsZXJzPEsgZXh0ZW5kcyBrZXlvZiBUPih0eXBlOiBLKTogKChhcmc6IFRbS10pID0+IHZvaWQpW10ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmhhbmRsZXJzW3R5cGUgYXMgc3RyaW5nXTtcclxuICAgIH1cclxuICAgIHByaXZhdGUgYWRkSGFuZGxlcjxLIGV4dGVuZHMga2V5b2YgVD4odHlwZTogSywgaGFuZGxlcjogKGFyZzogVFtLXSkgPT4gdm9pZCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5oYW5kbGVyc1t0eXBlIGFzIHN0cmluZ10pIHRoaXMuaGFuZGxlcnNbdHlwZSBhcyBzdHJpbmddID0gW107XHJcbiAgICAgICAgdGhpcy5oYW5kbGVyc1t0eXBlIGFzIHN0cmluZ10ucHVzaChoYW5kbGVyKTtcclxuICAgIH1cclxuICAgIHByaXZhdGUgY2xlYXJBbGxIYW5kbGVyczxLIGV4dGVuZHMga2V5b2YgVD4odHlwZTogSyk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaGFuZGxlcnNbdHlwZSBhcyBzdHJpbmddID0gW107XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlcjtcclxuIl19

        Object.defineProperties(exports, {
            EventEmitter: {
                'get': function() {
                    return EventEmitter;
                },
                enumerable: true
            },
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/tween/src/tween.js", function(require, exports, module) {
        /*globals window */
        var __extends = (this && this.__extends) || (function() {
            var extendStatics = function(d, b) {
                extendStatics = Object.setPrototypeOf ||
                    ({
                            __proto__: []
                        }
                        instanceof Array && function(d, b) {
                            d.__proto__ = b;
                        }) ||
                    function(d, b) {
                        for (var p in b) {
                            if (b.hasOwnProperty(p)) {
                                d[p] = b[p];
                            }
                        }
                    };
                return extendStatics(d, b);
            };
            return function(d, b) {
                extendStatics(d, b);

                function __() {
                    this.constructor = d;
                }
                d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
            };
        })();
        var __assign = (this && this.__assign) || function() {
            __assign = Object.assign || function(t) {
                var arguments$1 = arguments;

                for (var s, i = 1, n = arguments.length; i < n; i++) {
                    s = arguments$1[i];
                    for (var p in s) {
                        if (Object.prototype.hasOwnProperty.call(s, p)) {
                            t[p] = s[p];
                        }
                    }
                }
                return t;
            };
            return __assign.apply(this, arguments);
        };
        var __spreadArrays = (this && this.__spreadArrays) || function() {
            var arguments$1 = arguments;

            for (var s = 0, i = 0, il = arguments.length; i < il; i++) {
                s += arguments$1[i].length;
            }
            for (var r = Array(s), k = 0, i = 0; i < il; i++) {
                for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) {
                    r[k] = a[j];
                }
            }
            return r;
        };
        var rmlibrary_eventemitter = require("@rmlibrary/event-emitter")
        var bezierjs = require("./bezier.js")
        var easingjs = require("./easing.js")
        var requestAnimationFrame = globalThis.requestAnimationFrame ||
            function(cb) {
                return globalThis.setTimeout(function() {
                    return cb(new Date().getTime());
                }, 16);
            };
        var cancelAnimationFrame = globalThis.cancelAnimationFrame ||
            function(id) {
                globalThis.clearTimeout(id);
            };

        function getTime() {
            if (window.performance) {
                return window.performance.now();
            }
            return new Date().getTime();
        }
        var Timer = /** @class */ (function(_super) {
            __extends(Timer, _super);

            function Timer() {
                var _this = _super.call(this) || this;
                _this.ticking = false;
                _this.handleTick = _this.handleTick.bind(_this);
                return _this;
            }
            Timer.get = function() {
                return new Timer();
            };
            Timer.prototype.start = function() {
                this.time = getTime();
                this.timer = requestAnimationFrame(this.handleTick);
                this.ticking = true;
            };
            Timer.prototype.handleTick = function() {
                if (!this.ticking) {
                    return;
                }
                var now = getTime();
                this.trigger("tick", now - this.time);
                this.time = now;
                if (this.ticking) {
                    this.timer = requestAnimationFrame(this.handleTick);
                }
            };
            Timer.prototype.stop = function() {
                if (this.timer) {
                    cancelAnimationFrame(this.timer);
                    this.timer = null;
                    this.ticking = false;
                }
            };
            return Timer;
        }(rmlibrary_eventemitter.default));

        function lengthToValue(obj) {
            if (!obj.unit) {
                return obj.value;
            }
            return obj.value + obj.unit;
        }

        function interpolateLength(v1, v2, pct) {
            var unit = v1.unit;
            if (v1.unit !== v2.unit) {
                if (!v1.value) {
                    unit = v2.unit;
                } else if (!v2.value) {
                    unit = v1.unit;
                } else {
                    throw new TypeError('Cannot interpolate between the values "' + lengthToValue(v1) + '" and "' + lengthToValue(v2) + '"');
                }
            }
            var ret = lengthToValue({
                value: (v2.value - v1.value) * pct + v1.value,
                unit: unit,
            });
            return ret;
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        function parseCSSLength(value, propName) {
            if (typeof value === "number") {
                return {
                    value: value
                };
            }
            if (typeof value === "string") {
                var match = value.match(/^([+-]?\d+(?:\.\d+)?)(em|ex|ch|rem|vh|vw|vmin|vmax|px|mm|q|cm|in|pt|pc|%)?$/);
                if (match) {
                    return {
                        value: Number(match[1]),
                        unit: match[2],
                    };
                }
            }
        }

        function processProps(props) {
            return Object.keys(props).reduce(function(acc, key) {
                var _a;
                var t = typeof props[key];
                if (t !== "number" && t !== "string") {
                    throw new TypeError('Cannot animate the value "' + props[key] + "\" on property '" + key + "'");
                }
                var processed = parseCSSLength(props[key], key);
                if (!processed) {
                    throw new TypeError('Cannot animate the value "' + props[key] + "\" on property '" + key + "'");
                }
                return __assign(__assign({}, acc), (_a = {}, _a[key] = processed, _a));
            }, {});
        }
        var Deferred = /** @class */ (function() {
            function Deferred() {
                var _this = this;
                this.promise = new Promise(function(resolve, reject) {
                    _this.resolve = resolve;
                    _this.reject = reject;
                });
            }
            return Deferred;
        }());
        /**
         * A tween is a utility that helps to change the properties of an object smoothly over time.
         * It is mostly used to create animations.
         */
        var Tween = /** @class */ (function(_super) {
            __extends(Tween, _super);

            function Tween(target, tickFn) {
                var _this = _super.call(this) || this;
                _this._duration = 0;
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                _this._endProps = {};
                _this._queue = [];
                _this._position = 0;
                _this._loop = false;
                _this._target = target;
                _this.tickCb = tickFn;
                _this.handleTick = _this.handleTick.bind(_this);
                _this.handleCompleted = _this.handleCompleted.bind(_this);
                return _this;
            }
            Object.defineProperty(Tween.prototype, "target", {
                /** The object that will have its properties changed over time */
                get: function() {
                    return this._target;
                },
                enumerable: false,
                configurable: true
            });
            Object.defineProperty(Tween.prototype, "duration", {
                /** The total duration of the tween */
                get: function() {
                    return this._duration;
                },
                enumerable: false,
                configurable: true
            });
            /** Add another segment to the tween.
             *
             * Examples:
             * ```js
             * const myTween = tween({a: 10, b: 20})
             *     // Transition the `a` property from 10 to 30 over 500ms
             *     .to({a: 30}, 500, Easeing.easeIn)
             * ```
             *
             * **Notes:***
             * - If a property is not included in the [[props]] parameter, then it will not change during the segment.
             * - You can have a property change immediately in the middle of a tween by using a duration of 0.
             *
             * @param props an object containing the properties that should be transitioned
             * @param duration the amount of time that this segment should take
             * @param ease the easing function for this segment
             */
            Tween.prototype.to = function(props, duration, ease) {
                var _this = this;
                if (duration === void 0) {
                    duration = 0;
                }
                if (ease === void 0) {
                    ease = easingjs.Easing.linear;
                }
                var processedProps = processProps(props);
                var oldDuration = this.duration;
                this._duration += duration;
                var endProps = this._endProps;
                var target = this.target;
                var easeFn = easingjs.Easing.linear;
                if (typeof ease === "function") {
                    easeFn = ease;
                }
                if (typeof ease === "string" && easingjs.Easing[ease]) {
                    easeFn = easingjs.Easing[ease];
                }
                this._queue.push({
                    startTime: oldDuration,
                    endTime: oldDuration + duration,
                    duration: duration,
                    easeFn: easeFn,
                    props: Object.keys(props).map(function(key) {
                        var startValue = endProps[key];
                        var endValue = processedProps[key];
                        if (duration <= 0) {
                            startValue = endValue;
                        } else if (!startValue) {
                            var processed = parseCSSLength(target[key], key);
                            if (!processed) {
                                throw new TypeError('Cannot animate the value "' + props[key] + "\" on property '" + key + "'");
                            }
                            startValue = processed;
                        }
                        if (key !== "transform" && startValue.unit !== endValue.unit && startValue.value && endValue.value) {
                            throw new TypeError("Cannot animate the property '" +
                                key +
                                "' from \"" +
                                lengthToValue(startValue) +
                                '" to "' +
                                lengthToValue(endValue) +
                                '"');
                        }
                        _this._endProps[key] = endValue;
                        return {
                            prop: key,
                            startValue: startValue,
                            endValue: endValue,
                        };
                    }),
                });
                return this;
            };
            /** Add a segment to the tween where nothing changes.
             *
             * @param duration
             */
            Tween.prototype.wait = function(duration) {
                return this.to({}, duration);
            };
            /**
             * Reset the tween back to its starting position.
             *
             * **Note**: This will not change any properties on the target.
             */
            Tween.prototype.reset = function() {
                this._position = 0;
                return this;
            };
            /** Run the tween.
             *
             * @param loop when true the tween will play infinitely (until it is stopped)
             * @returns A Promise that resolves when the tween finishes
             */
            Tween.prototype.run = function(loop) {
                if (loop === void 0) {
                    loop = false;
                }
                this._deferred = new Deferred();
                this.stop();
                this._loop = loop;
                this.reset();
                this._timer = new Timer().on("tick", this.handleTick);
                this._timer.start();
                return this._deferred.promise;
            };
            /**
             * @private
             */
            Tween.prototype.handleCompleted = function() {
                if (this._loop) {
                    this.run(true);
                } else if (this._deferred) {
                    this._deferred.resolve(this);
                }
            };
            /**
             * @private
             */
            Tween.prototype.handleTick = function(delta) {
                var oldPosition = this._position || 0;
                var tweenPosition = oldPosition + delta;
                var target = this.target;
                this._queue.forEach(function(q) {
                    var itemOldPosition = oldPosition - q.startTime;
                    var itemPosition = tweenPosition - q.startTime;
                    if (itemPosition > q.duration && itemOldPosition <= q.duration) {
                        itemPosition = q.duration;
                    }
                    if (itemPosition >= 0 && itemPosition <= q.duration) {
                        var itemPct_1 = q.duration === 0 ? 0 : q.easeFn(itemPosition / q.duration);
                        q.props.forEach(function(p) {
                            var propValue = interpolateLength(p.startValue, p.endValue, itemPct_1);
                            target[p.prop] = propValue;
                        });
                    }
                });
                this._position = tweenPosition;
                if (typeof this.tickCb === "function") {
                    this.tickCb(this.target);
                }
                this.trigger("tick", this);
                if (tweenPosition > this.duration) {
                    if (this._timer) {
                        this._timer.stop();
                        this._timer = null;
                    }
                    requestAnimationFrame(this.handleCompleted);
                }
            };
            /** Stop the tween in its current porition */
            Tween.prototype.stop = function() {
                if (this._timer) {
                    this._timer.stop();
                    this._timer = null;
                }
            };
            /** Make the tween skip to the end. */
            Tween.prototype.skipToEnd = function() {
                if (this._timer) {
                    this.handleTick(this.duration - this._position);
                    this.stop();
                    requestAnimationFrame(this.handleCompleted);
                }
            };
            return Tween;
        }(rmlibrary_eventemitter.default));

        /**
         * A tween that runs it's child tweens in parallel.
         */
        var ParallelTween = /** @class */ (function(_super) {
            __extends(ParallelTween, _super);

            function ParallelTween() {
                var arguments$1 = arguments;

                var children = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    children[_i] = arguments$1[_i];
                }
                var _this = _super.call(this, {}) || this;
                _this.children = children;
                _this._duration = children.reduce(function(duration, child) {
                    return Math.max(duration, child.duration);
                }, 0);
                return _this;
            }
            ParallelTween.prototype.to = function() {
                throw new Error("Can't use ParallelTween.to()");
            };
            ParallelTween.prototype.wait = function() {
                throw new Error("Can't use ParallelTween.wait()");
            };
            /**
             * Reset the tween back to its starting position.
             *
             * **Note**: This will not change any properties on the target.
             */
            ParallelTween.prototype.reset = function() {
                _super.prototype.reset.call(this);
                this.children.forEach(function(c) {
                    c.reset();
                });
                return this;
            };
            /** @private */
            ParallelTween.prototype.handleTick = function(delta) {
                var oldPosition = this._position;
                var tweenPosition = oldPosition + delta;
                this.children.forEach(function(c) {
                    return c.handleTick(delta);
                });
                this._position = tweenPosition;
                this.trigger("tick", this);
                if (tweenPosition > this.duration) {
                    if (this._timer) {
                        this._timer.stop();
                        this._timer = null;
                    }
                    requestAnimationFrame(this.handleCompleted);
                }
            };
            return ParallelTween;
        }(Tween));

        /**
         * A tween that runs it's child tweens one after the other.
         */
        var SeriesTween = /** @class */ (function(_super) {
            __extends(SeriesTween, _super);

            function SeriesTween() {
                var arguments$1 = arguments;

                var children = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    children[_i] = arguments$1[_i];
                }
                var _this = _super.call(this, {}) || this;
                var lastItem = null;
                _this.children = children.map(function(c) {
                    var startTime = lastItem ? lastItem.endTime : 0;
                    lastItem = {
                        startTime: startTime,
                        endTime: startTime + c.duration,
                        duration: c.duration,
                        inst: c,
                    };
                    return lastItem;
                });
                _this._duration = _this.children[_this.children.length - 1].endTime;
                return _this;
            }
            SeriesTween.prototype.to = function() {
                throw new Error("Can't use SeriesTween.to()");
            };
            SeriesTween.prototype.wait = function() {
                throw new Error("Can't use SeriesTween.wait()");
            };
            /**
             * Reset the tween back to its starting position.
             *
             * **Note**: This will not change any properties on the target.
             */
            SeriesTween.prototype.reset = function() {
                _super.prototype.reset.call(this);
                this.children.forEach(function(c) {
                    c.inst.reset();
                });
                return this;
            };
            /** @private */
            SeriesTween.prototype.handleTick = function(delta) {
                var oldPosition = this._position;
                var newPosition = oldPosition + delta;
                this.children.forEach(function(c) {
                    if (c.startTime <= newPosition && c.endTime >= newPosition) {
                        if (c.startTime > oldPosition) {
                            c.inst.reset();
                            c.inst.handleTick(newPosition - c.startTime);
                        } else {
                            c.inst.handleTick(delta);
                        }
                    } else if (c.endTime < newPosition && c.endTime > oldPosition) {
                        c.inst.handleTick(delta);
                    }
                });
                this._position = newPosition;
                this.trigger("tick", this);
                if (newPosition > this.duration) {
                    if (this._timer) {
                        this._timer.stop();
                        this._timer = null;
                    }
                    requestAnimationFrame(this.handleCompleted);
                }
            };
            return SeriesTween;
        }(Tween));

        /** Create a new [[Tween]] with the given target.
         *
         * Example:
         * ```js
         * const myTween = tween({a: 0})
         *     .to({a: 10}, 500, Easing.easeInOut)
         *     .run();
         * ```
         */
        function tween(target) {
            return new Tween(target);
        }
        /** Create a new [[SeriesTween]] with the given tweens. A series tween runs
         * each child tween one after the other.
         *
         * Example:
         * ```js
         * const mySeriesTween = series(
         *     tween1,
         *     tween2
         * ).run();
         * ```
         */
        function series() {
            var arguments$1 = arguments;

            var children = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                children[_i] = arguments$1[_i];
            }
            return new(SeriesTween.bind.apply(SeriesTween, __spreadArrays([void 0], children)))();
        }
        /** Create a new [[ParallelTween]] with the given tweens. A parallel tween runs
         * each child tween at the same time as one another.
         *
         * Example:
         * ```js
         * const myParallelTween = parallel(
         *     tween1,
         *     tween2
         * ).run();
         * ```
         */
        function parallel() {
            var arguments$1 = arguments;

            var children = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                children[_i] = arguments$1[_i];
            }
            return new(ParallelTween.bind.apply(ParallelTween, __spreadArrays([void 0], children)))();
        }
        /** An object that contains all of the built-in easing functions.
         *
         * Example:
         * ```js
         * const myTween = tween({a: 0})
         *     .to({a: 10}, 500, Easing.easeInOut)
         *     .run();
         * ```
         */
        /** Create an easing function from a cubic bezier curve.
         *
         * See https://cubic-bezier.com/ for help createing the control points.
         *
         * @param x1 x value of the 1st control point
         * @param y1 y value of the 1st control point
         * @param x2 x value of the 2nd control point
         * @param y2 y value of the 2nd control point
         */
        function cubicBezier(x1, y1, x2, y2) {
            var cubicBezier = new bezierjs.CubicBezier(x1, y1, x2, y2);
            return function(x) {
                return cubicBezier.y(x);
            };
        }
        var DEFAULT_EXPORT = {
            tween: tween,
            series: series,
            parallel: parallel,
            Easing: easingjs.Easing,
        };
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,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Ozs7OztHQVFHO0FBRUg7Ozs7Ozs7O0dBUUc7QUFDSCxNQUFNLFVBQVUsV0FBVyxDQUFDLEVBQVUsRUFBRSxFQUFVLEVBQUUsRUFBVSxFQUFFLEVBQVU7SUFDdEUsSUFBTSxXQUFXLEdBQUcsSUFBSSxXQUFXLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUM7SUFDcEQsT0FBTyxVQUFDLENBQUMsSUFBSyxPQUFBLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQWhCLENBQWdCLENBQUM7QUFDbkMsQ0FBQztBQUVELGVBQWU7SUFDWCxLQUFLLEVBQUUsS0FBSztJQUNaLE1BQU0sRUFBRSxNQUFNO0lBQ2QsUUFBUSxFQUFFLFFBQVE7SUFDbEIsTUFBTSxFQUFFLE1BQU07Q0FDakIsQ0FBQyIsImZpbGUiOiJzcmMvdHdlZW4uanMiLCJzb3VyY2VzQ29udGVudCI6WyIvKmdsb2JhbHMgd2luZG93ICovXG5cbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSBcIkBybWxpYnJhcnkvZXZlbnQtZW1pdHRlclwiO1xuaW1wb3J0IHsgQ3ViaWNCZXppZXIgfSBmcm9tIFwiLi9iZXppZXIuanNcIjtcbmltcG9ydCB7IEVhc2luZ0Z1bmN0aW9uLCBFYXNpbmcsIEVhc2UgfSBmcm9tIFwiLi9lYXNpbmcuanNcIjtcblxuY29uc3QgcmVxdWVzdEFuaW1hdGlvbkZyYW1lID1cbiAgICBnbG9iYWxUaGlzLnJlcXVlc3RBbmltYXRpb25GcmFtZSB8fFxuICAgIGZ1bmN0aW9uIChjYjogRnJhbWVSZXF1ZXN0Q2FsbGJhY2spIHtcbiAgICAgICAgcmV0dXJuIGdsb2JhbFRoaXMuc2V0VGltZW91dCgoKSA9PiBjYihuZXcgRGF0ZSgpLmdldFRpbWUoKSksIDE2KTtcbiAgICB9O1xuY29uc3QgY2FuY2VsQW5pbWF0aW9uRnJhbWUgPVxuICAgIGdsb2JhbFRoaXMuY2FuY2VsQW5pbWF0aW9uRnJhbWUgfHxcbiAgICBmdW5jdGlvbiAoaWQ6IG51bWJlcikge1xuICAgICAgICBnbG9iYWxUaGlzLmNsZWFyVGltZW91dChpZCk7XG4gICAgfTtcblxuZnVuY3Rpb24gZ2V0VGltZSgpOiBudW1iZXIge1xuICAgIGlmICh3aW5kb3cucGVyZm9ybWFuY2UpIHJldHVybiB3aW5kb3cucGVyZm9ybWFuY2Uubm93KCk7XG4gICAgcmV0dXJuIG5ldyBEYXRlKCkuZ2V0VGltZSgpO1xufVxuXG5pbnRlcmZhY2UgVGltZXJFdmVudHMge1xuICAgIHRpY2s6IG51bWJlcjtcbn1cblxuY2xhc3MgVGltZXIgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8VGltZXJFdmVudHM+IHtcbiAgICBwcml2YXRlIHRpbWU6IG51bWJlcjtcbiAgICBwcml2YXRlIHRpbWVyOiBudW1iZXI7XG4gICAgcHJpdmF0ZSB0aWNraW5nID0gZmFsc2U7XG5cbiAgICBwdWJsaWMgc3RhdGljIGdldCgpOiBUaW1lciB7XG4gICAgICAgIHJldHVybiBuZXcgVGltZXIoKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKCk7XG5cbiAgICAgICAgdGhpcy5oYW5kbGVUaWNrID0gdGhpcy5oYW5kbGVUaWNrLmJpbmQodGhpcyk7XG4gICAgfVxuXG4gICAgcHVibGljIHN0YXJ0KCk6IHZvaWQge1xuICAgICAgICB0aGlzLnRpbWUgPSBnZXRUaW1lKCk7XG4gICAgICAgIHRoaXMudGltZXIgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5oYW5kbGVUaWNrKTtcbiAgICAgICAgdGhpcy50aWNraW5nID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGhhbmRsZVRpY2soKTogdm9pZCB7XG4gICAgICAgIGlmICghdGhpcy50aWNraW5nKSByZXR1cm47XG5cbiAgICAgICAgY29uc3Qgbm93ID0gZ2V0VGltZSgpO1xuICAgICAgICB0aGlzLnRyaWdnZXIoXCJ0aWNrXCIsIG5vdyAtIHRoaXMudGltZSk7XG4gICAgICAgIHRoaXMudGltZSA9IG5vdztcblxuICAgICAgICBpZiAodGhpcy50aWNraW5nKSB0aGlzLnRpbWVyID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMuaGFuZGxlVGljayk7XG4gICAgfVxuXG4gICAgcHVibGljIHN0b3AoKTogdm9pZCB7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyKSB7XG4gICAgICAgICAgICBjYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLnRpbWVyKTtcbiAgICAgICAgICAgIHRoaXMudGltZXIgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy50aWNraW5nID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmZ1bmN0aW9uIGxlbmd0aFRvVmFsdWUob2JqOiBDU1NWYWx1ZSk6IHN0cmluZyB8IG51bWJlciB7XG4gICAgaWYgKCFvYmoudW5pdCkgcmV0dXJuIG9iai52YWx1ZTtcbiAgICByZXR1cm4gb2JqLnZhbHVlICsgb2JqLnVuaXQ7XG59XG5cbmZ1bmN0aW9uIGludGVycG9sYXRlTGVuZ3RoKHYxOiBDU1NWYWx1ZSwgdjI6IENTU1ZhbHVlLCBwY3Q6IG51bWJlcik6IHN0cmluZyB8IG51bWJlciB7XG4gICAgbGV0IHVuaXQgPSB2MS51bml0O1xuXG4gICAgaWYgKHYxLnVuaXQgIT09IHYyLnVuaXQpIHtcbiAgICAgICAgaWYgKCF2MS52YWx1ZSkge1xuICAgICAgICAgICAgdW5pdCA9IHYyLnVuaXQ7XG4gICAgICAgIH0gZWxzZSBpZiAoIXYyLnZhbHVlKSB7XG4gICAgICAgICAgICB1bml0ID0gdjEudW5pdDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICAgICAgICAgICAgJ0Nhbm5vdCBpbnRlcnBvbGF0ZSBiZXR3ZWVuIHRoZSB2YWx1ZXMgXCInICsgbGVuZ3RoVG9WYWx1ZSh2MSkgKyAnXCIgYW5kIFwiJyArIGxlbmd0aFRvVmFsdWUodjIpICsgJ1wiJyxcbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByZXQgPSBsZW5ndGhUb1ZhbHVlKHtcbiAgICAgICAgdmFsdWU6ICh2Mi52YWx1ZSAtIHYxLnZhbHVlKSAqIHBjdCArIHYxLnZhbHVlLFxuICAgICAgICB1bml0OiB1bml0LFxuICAgIH0pO1xuICAgIHJldHVybiByZXQ7XG59XG5cbmludGVyZmFjZSBDU1NWYWx1ZSB7XG4gICAgdmFsdWU6IG51bWJlcjtcbiAgICB1bml0Pzogc3RyaW5nO1xufVxuXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLXVudXNlZC12YXJzXG5mdW5jdGlvbiBwYXJzZUNTU0xlbmd0aCh2YWx1ZTogc3RyaW5nIHwgbnVtYmVyLCBwcm9wTmFtZT86IHN0cmluZyk6IENTU1ZhbHVlIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSBcIm51bWJlclwiKSByZXR1cm4geyB2YWx1ZTogdmFsdWUgfTtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgIGNvbnN0IG1hdGNoID0gdmFsdWUubWF0Y2goL14oWystXT9cXGQrKD86XFwuXFxkKyk/KShlbXxleHxjaHxyZW18dmh8dnd8dm1pbnx2bWF4fHB4fG1tfHF8Y218aW58cHR8cGN8JSk/JC8pO1xuXG4gICAgICAgIGlmIChtYXRjaCkge1xuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICB2YWx1ZTogTnVtYmVyKG1hdGNoWzFdKSxcbiAgICAgICAgICAgICAgICB1bml0OiBtYXRjaFsyXSxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmludGVyZmFjZSBUd2VlbmFibGUge1xuICAgIFtrZXk6IHN0cmluZ106IGFueTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG59XG5cbnR5cGUgUHJvY2Vzc2VkPFQ+ID0ge1xuICAgIFtQIGluIGtleW9mIFRdOiBDU1NWYWx1ZTtcbn07XG5cbmZ1bmN0aW9uIHByb2Nlc3NQcm9wczxUIGV4dGVuZHMgVHdlZW5hYmxlPihwcm9wczogVCk6IFByb2Nlc3NlZDxUPiB7XG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKHByb3BzKS5yZWR1Y2UoKGFjYzogUHJvY2Vzc2VkPFQ+LCBrZXk6IHN0cmluZykgPT4ge1xuICAgICAgICBjb25zdCB0ID0gdHlwZW9mIHByb3BzW2tleV07XG4gICAgICAgIGlmICh0ICE9PSBcIm51bWJlclwiICYmIHQgIT09IFwic3RyaW5nXCIpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0Nhbm5vdCBhbmltYXRlIHRoZSB2YWx1ZSBcIicgKyBwcm9wc1trZXldICsgXCJcXFwiIG9uIHByb3BlcnR5ICdcIiArIGtleSArIFwiJ1wiKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBwcm9jZXNzZWQgPSBwYXJzZUNTU0xlbmd0aChwcm9wc1trZXldLCBrZXkpO1xuICAgICAgICBpZiAoIXByb2Nlc3NlZCkgdGhyb3cgbmV3IFR5cGVFcnJvcignQ2Fubm90IGFuaW1hdGUgdGhlIHZhbHVlIFwiJyArIHByb3BzW2tleV0gKyBcIlxcXCIgb24gcHJvcGVydHkgJ1wiICsga2V5ICsgXCInXCIpO1xuXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5hY2MsXG4gICAgICAgICAgICBba2V5XTogcHJvY2Vzc2VkLFxuICAgICAgICB9O1xuICAgIH0sIHt9IGFzIFByb2Nlc3NlZDxUPik7XG59XG5cbmludGVyZmFjZSBQcm9wU2VnbWVudDxUPiB7XG4gICAgcHJvcDoga2V5b2YgVDtcbiAgICBzdGFydFZhbHVlOiBDU1NWYWx1ZTtcbiAgICBlbmRWYWx1ZTogQ1NTVmFsdWU7XG59XG5cbmludGVyZmFjZSBUd2VlblF1ZXVlSXRlbTxUPiB7XG4gICAgc3RhcnRUaW1lOiBudW1iZXI7XG4gICAgZW5kVGltZTogbnVtYmVyO1xuICAgIGR1cmF0aW9uOiBudW1iZXI7XG4gICAgZWFzZUZuOiBFYXNpbmdGdW5jdGlvbjtcbiAgICBwcm9wczogUHJvcFNlZ21lbnQ8VD5bXTtcbn1cblxudHlwZSBDYkZ1bmN0aW9uID0gKCkgPT4gdm9pZDtcblxuaW50ZXJmYWNlIFR3ZWVuTGlrZSB7XG4gICAgaGFuZGxlVGljayhkZWx0YTogbnVtYmVyKTogdm9pZDtcbiAgICBoYW5kbGVDb21wbGV0ZWQoKTogdm9pZDtcbiAgICBkdXJhdGlvbjogbnVtYmVyO1xuICAgIHJlc2V0KCk6IHRoaXM7XG59XG5cbmNsYXNzIERlZmVycmVkPFQ+IHtcbiAgICBwdWJsaWMgcmVhZG9ubHkgcHJvbWlzZTogUHJvbWlzZTxUPjtcbiAgICBwdWJsaWMgcmVzb2x2ZTogKHY6IFQgfCBQcm9taXNlTGlrZTxUPikgPT4gdm9pZDtcbiAgICBwdWJsaWMgcmVqZWN0OiAoZXJyOiBhbnkpID0+IHZvaWQ7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICB0aGlzLnByb21pc2UgPSBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICB0aGlzLnJlc29sdmUgPSByZXNvbHZlO1xuICAgICAgICAgICAgdGhpcy5yZWplY3QgPSByZWplY3Q7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuaW50ZXJmYWNlIFR3ZWVuRXZlbnRzPFQ+IHtcbiAgICB0aWNrOiBUd2VlbjxUPjtcbn1cblxuLyoqXG4gKiBBIHR3ZWVuIGlzIGEgdXRpbGl0eSB0aGF0IGhlbHBzIHRvIGNoYW5nZSB0aGUgcHJvcGVydGllcyBvZiBhbiBvYmplY3Qgc21vb3RobHkgb3ZlciB0aW1lLlxuICogSXQgaXMgbW9zdGx5IHVzZWQgdG8gY3JlYXRlIGFuaW1hdGlvbnMuXG4gKi9cbmV4cG9ydCBjbGFzcyBUd2VlbjxUIGV4dGVuZHMgVHdlZW5hYmxlPiBleHRlbmRzIEV2ZW50RW1pdHRlcjxUd2VlbkV2ZW50czxUPj4gaW1wbGVtZW50cyBUd2Vlbkxpa2Uge1xuICAgIHByaXZhdGUgX3RhcmdldDogVDtcbiAgICBwcm90ZWN0ZWQgX2R1cmF0aW9uID0gMDtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIHByaXZhdGUgX2VuZFByb3BzOiBQcm9jZXNzZWQ8YW55PiA9IHt9O1xuICAgIHByaXZhdGUgX3F1ZXVlOiBUd2VlblF1ZXVlSXRlbTxUPltdID0gW107XG4gICAgcHJvdGVjdGVkIF9wb3NpdGlvbiA9IDA7XG4gICAgcHJpdmF0ZSBfZGVmZXJyZWQ6IERlZmVycmVkPHRoaXM+O1xuICAgIHByaXZhdGUgX2xvb3AgPSBmYWxzZTtcbiAgICBwcm90ZWN0ZWQgX3RpbWVyOiBUaW1lcjtcbiAgICBwcml2YXRlIHRpY2tDYjogKHRhcmdldDogVCkgPT4gdm9pZDtcblxuICAgIHB1YmxpYyBjb25zdHJ1Y3Rvcih0YXJnZXQ6IFQsIHRpY2tGbj86ICh0YXJnZXQ6IFQpID0+IHZvaWQpIHtcbiAgICAgICAgc3VwZXIoKTtcblxuICAgICAgICB0aGlzLl90YXJnZXQgPSB0YXJnZXQ7XG4gICAgICAgIHRoaXMudGlja0NiID0gdGlja0ZuO1xuXG4gICAgICAgIHRoaXMuaGFuZGxlVGljayA9IHRoaXMuaGFuZGxlVGljay5iaW5kKHRoaXMpO1xuICAgICAgICB0aGlzLmhhbmRsZUNvbXBsZXRlZCA9IHRoaXMuaGFuZGxlQ29tcGxldGVkLmJpbmQodGhpcyk7XG4gICAgfVxuXG4gICAgLyoqIFRoZSBvYmplY3QgdGhhdCB3aWxsIGhhdmUgaXRzIHByb3BlcnRpZXMgY2hhbmdlZCBvdmVyIHRpbWUgKi9cbiAgICBwdWJsaWMgZ2V0IHRhcmdldCgpOiBUIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3RhcmdldDtcbiAgICB9XG5cbiAgICAvKiogVGhlIHRvdGFsIGR1cmF0aW9uIG9mIHRoZSB0d2VlbiAqL1xuICAgIHB1YmxpYyBnZXQgZHVyYXRpb24oKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2R1cmF0aW9uO1xuICAgIH1cblxuICAgIC8qKiBBZGQgYW5vdGhlciBzZWdtZW50IHRvIHRoZSB0d2Vlbi5cbiAgICAgKlxuICAgICAqIEV4YW1wbGVzOlxuICAgICAqIGBgYGpzXG4gICAgICogY29uc3QgbXlUd2VlbiA9IHR3ZWVuKHthOiAxMCwgYjogMjB9KVxuICAgICAqICAgICAvLyBUcmFuc2l0aW9uIHRoZSBgYWAgcHJvcGVydHkgZnJvbSAxMCB0byAzMCBvdmVyIDUwMG1zXG4gICAgICogICAgIC50byh7YTogMzB9LCA1MDAsIEVhc2VpbmcuZWFzZUluKVxuICAgICAqIGBgYFxuICAgICAqXG4gICAgICogKipOb3RlczoqKipcbiAgICAgKiAtIElmIGEgcHJvcGVydHkgaXMgbm90IGluY2x1ZGVkIGluIHRoZSBbW3Byb3BzXV0gcGFyYW1ldGVyLCB0aGVuIGl0IHdpbGwgbm90IGNoYW5nZSBkdXJpbmcgdGhlIHNlZ21lbnQuXG4gICAgICogLSBZb3UgY2FuIGhhdmUgYSBwcm9wZXJ0eSBjaGFuZ2UgaW1tZWRpYXRlbHkgaW4gdGhlIG1pZGRsZSBvZiBhIHR3ZWVuIGJ5IHVzaW5nIGEgZHVyYXRpb24gb2YgMC5cbiAgICAgKlxuICAgICAqIEBwYXJhbSBwcm9wcyBhbiBvYmplY3QgY29udGFpbmluZyB0aGUgcHJvcGVydGllcyB0aGF0IHNob3VsZCBiZSB0cmFuc2l0aW9uZWRcbiAgICAgKiBAcGFyYW0gZHVyYXRpb24gdGhlIGFtb3VudCBvZiB0aW1lIHRoYXQgdGhpcyBzZWdtZW50IHNob3VsZCB0YWtlXG4gICAgICogQHBhcmFtIGVhc2UgdGhlIGVhc2luZyBmdW5jdGlvbiBmb3IgdGhpcyBzZWdtZW50XG4gICAgICovXG4gICAgcHVibGljIHRvKHByb3BzOiBQYXJ0aWFsPFQ+LCBkdXJhdGlvbiA9IDAsIGVhc2U6IEVhc2UgPSBFYXNpbmcubGluZWFyKTogdGhpcyB7XG4gICAgICAgIGNvbnN0IHByb2Nlc3NlZFByb3BzID0gcHJvY2Vzc1Byb3BzKHByb3BzKTtcbiAgICAgICAgY29uc3Qgb2xkRHVyYXRpb24gPSB0aGlzLmR1cmF0aW9uO1xuICAgICAgICB0aGlzLl9kdXJhdGlvbiArPSBkdXJhdGlvbjtcbiAgICAgICAgY29uc3QgZW5kUHJvcHMgPSB0aGlzLl9lbmRQcm9wcztcbiAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy50YXJnZXQ7XG4gICAgICAgIGxldCBlYXNlRm4gPSBFYXNpbmcubGluZWFyO1xuICAgICAgICBpZiAodHlwZW9mIGVhc2UgPT09IFwiZnVuY3Rpb25cIikgZWFzZUZuID0gZWFzZTtcbiAgICAgICAgaWYgKHR5cGVvZiBlYXNlID09PSBcInN0cmluZ1wiICYmIEVhc2luZ1tlYXNlXSkgZWFzZUZuID0gRWFzaW5nW2Vhc2VdO1xuICAgICAgICB0aGlzLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICAgIHN0YXJ0VGltZTogb2xkRHVyYXRpb24sXG4gICAgICAgICAgICBlbmRUaW1lOiBvbGREdXJhdGlvbiArIGR1cmF0aW9uLFxuICAgICAgICAgICAgZHVyYXRpb246IGR1cmF0aW9uLFxuICAgICAgICAgICAgZWFzZUZuOiBlYXNlRm4sXG4gICAgICAgICAgICBwcm9wczogT2JqZWN0LmtleXMocHJvcHMpLm1hcCgoa2V5KSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IHN0YXJ0VmFsdWUgPSBlbmRQcm9wc1trZXldO1xuICAgICAgICAgICAgICAgIGNvbnN0IGVuZFZhbHVlID0gcHJvY2Vzc2VkUHJvcHNba2V5XTtcblxuICAgICAgICAgICAgICAgIGlmIChkdXJhdGlvbiA8PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWUgPSBlbmRWYWx1ZTtcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKCFzdGFydFZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHByb2Nlc3NlZCA9IHBhcnNlQ1NTTGVuZ3RoKHRhcmdldFtrZXldLCBrZXkpO1xuICAgICAgICAgICAgICAgICAgICBpZiAoIXByb2Nlc3NlZClcbiAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0Nhbm5vdCBhbmltYXRlIHRoZSB2YWx1ZSBcIicgKyBwcm9wc1trZXldICsgXCJcXFwiIG9uIHByb3BlcnR5ICdcIiArIGtleSArIFwiJ1wiKTtcbiAgICAgICAgICAgICAgICAgICAgc3RhcnRWYWx1ZSA9IHByb2Nlc3NlZDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoa2V5ICE9PSBcInRyYW5zZm9ybVwiICYmIHN0YXJ0VmFsdWUudW5pdCAhPT0gZW5kVmFsdWUudW5pdCAmJiBzdGFydFZhbHVlLnZhbHVlICYmIGVuZFZhbHVlLnZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICAgICAgICAgICAgICAgICAgICBcIkNhbm5vdCBhbmltYXRlIHRoZSBwcm9wZXJ0eSAnXCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleSArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCInIGZyb20gXFxcIlwiICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZW5ndGhUb1ZhbHVlKHN0YXJ0VmFsdWUpICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAnXCIgdG8gXCInICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZW5ndGhUb1ZhbHVlKGVuZFZhbHVlKSArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJ1wiJyxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0aGlzLl9lbmRQcm9wc1trZXldID0gZW5kVmFsdWU7XG5cbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICBwcm9wOiBrZXksXG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IHN0YXJ0VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIGVuZFZhbHVlOiBlbmRWYWx1ZSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfSksXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cblxuICAgIC8qKiBBZGQgYSBzZWdtZW50IHRvIHRoZSB0d2VlbiB3aGVyZSBub3RoaW5nIGNoYW5nZXMuXG4gICAgICpcbiAgICAgKiBAcGFyYW0gZHVyYXRpb25cbiAgICAgKi9cbiAgICBwdWJsaWMgd2FpdChkdXJhdGlvbjogbnVtYmVyKTogdGhpcyB7XG4gICAgICAgIHJldHVybiB0aGlzLnRvKHt9LCBkdXJhdGlvbik7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogUmVzZXQgdGhlIHR3ZWVuIGJhY2sgdG8gaXRzIHN0YXJ0aW5nIHBvc2l0aW9uLlxuICAgICAqXG4gICAgICogKipOb3RlKio6IFRoaXMgd2lsbCBub3QgY2hhbmdlIGFueSBwcm9wZXJ0aWVzIG9uIHRoZSB0YXJnZXQuXG4gICAgICovXG4gICAgcHVibGljIHJlc2V0KCk6IHRoaXMge1xuICAgICAgICB0aGlzLl9wb3NpdGlvbiA9IDA7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cblxuICAgIC8qKiBSdW4gdGhlIHR3ZWVuLlxuICAgICAqXG4gICAgICogQHBhcmFtIGxvb3Agd2hlbiB0cnVlIHRoZSB0d2VlbiB3aWxsIHBsYXkgaW5maW5pdGVseSAodW50aWwgaXQgaXMgc3RvcHBlZClcbiAgICAgKiBAcmV0dXJucyBBIFByb21pc2UgdGhhdCByZXNvbHZlcyB3aGVuIHRoZSB0d2VlbiBmaW5pc2hlc1xuICAgICAqL1xuICAgIHB1YmxpYyBydW4obG9vcCA9IGZhbHNlKTogUHJvbWlzZTx0aGlzPiB7XG4gICAgICAgIHRoaXMuX2RlZmVycmVkID0gbmV3IERlZmVycmVkPHRoaXM+KCk7XG4gICAgICAgIHRoaXMuc3RvcCgpO1xuICAgICAgICB0aGlzLl9sb29wID0gbG9vcDtcbiAgICAgICAgdGhpcy5yZXNldCgpO1xuXG4gICAgICAgIHRoaXMuX3RpbWVyID0gbmV3IFRpbWVyKCkub24oXCJ0aWNrXCIsIHRoaXMuaGFuZGxlVGljayk7XG4gICAgICAgIHRoaXMuX3RpbWVyLnN0YXJ0KCk7XG5cbiAgICAgICAgcmV0dXJuIHRoaXMuX2RlZmVycmVkLnByb21pc2U7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBwdWJsaWMgaGFuZGxlQ29tcGxldGVkKCk6IHZvaWQge1xuICAgICAgICBpZiAodGhpcy5fbG9vcCkgdGhpcy5ydW4odHJ1ZSk7XG4gICAgICAgIGVsc2UgaWYgKHRoaXMuX2RlZmVycmVkKSB0aGlzLl9kZWZlcnJlZC5yZXNvbHZlKHRoaXMpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgcHVibGljIGhhbmRsZVRpY2soZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBjb25zdCBvbGRQb3NpdGlvbiA9IHRoaXMuX3Bvc2l0aW9uIHx8IDA7XG4gICAgICAgIGNvbnN0IHR3ZWVuUG9zaXRpb24gPSBvbGRQb3NpdGlvbiArIGRlbHRhO1xuICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLnRhcmdldDtcblxuICAgICAgICB0aGlzLl9xdWV1ZS5mb3JFYWNoKChxKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBpdGVtT2xkUG9zaXRpb24gPSBvbGRQb3NpdGlvbiAtIHEuc3RhcnRUaW1lO1xuICAgICAgICAgICAgbGV0IGl0ZW1Qb3NpdGlvbiA9IHR3ZWVuUG9zaXRpb24gLSBxLnN0YXJ0VGltZTtcblxuICAgICAgICAgICAgaWYgKGl0ZW1Qb3NpdGlvbiA+IHEuZHVyYXRpb24gJiYgaXRlbU9sZFBvc2l0aW9uIDw9IHEuZHVyYXRpb24pIGl0ZW1Qb3NpdGlvbiA9IHEuZHVyYXRpb247XG5cbiAgICAgICAgICAgIGlmIChpdGVtUG9zaXRpb24gPj0gMCAmJiBpdGVtUG9zaXRpb24gPD0gcS5kdXJhdGlvbikge1xuICAgICAgICAgICAgICAgIGNvbnN0IGl0ZW1QY3QgPSBxLmR1cmF0aW9uID09PSAwID8gMCA6IHEuZWFzZUZuKGl0ZW1Qb3NpdGlvbiAvIHEuZHVyYXRpb24pO1xuICAgICAgICAgICAgICAgIHEucHJvcHMuZm9yRWFjaCgocCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBwcm9wVmFsdWUgPSBpbnRlcnBvbGF0ZUxlbmd0aChwLnN0YXJ0VmFsdWUsIHAuZW5kVmFsdWUsIGl0ZW1QY3QpIGFzIFRba2V5b2YgVF07XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFtwLnByb3BdID0gcHJvcFZhbHVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLl9wb3NpdGlvbiA9IHR3ZWVuUG9zaXRpb247XG5cbiAgICAgICAgaWYgKHR5cGVvZiB0aGlzLnRpY2tDYiA9PT0gXCJmdW5jdGlvblwiKSB0aGlzLnRpY2tDYih0aGlzLnRhcmdldCk7XG4gICAgICAgIHRoaXMudHJpZ2dlcihcInRpY2tcIiwgdGhpcyk7XG5cbiAgICAgICAgaWYgKHR3ZWVuUG9zaXRpb24gPiB0aGlzLmR1cmF0aW9uKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5fdGltZXIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLl90aW1lci5zdG9wKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5fdGltZXIgPSBudWxsO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMuaGFuZGxlQ29tcGxldGVkKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKiBTdG9wIHRoZSB0d2VlbiBpbiBpdHMgY3VycmVudCBwb3JpdGlvbiAqL1xuICAgIHB1YmxpYyBzdG9wKCk6IHZvaWQge1xuICAgICAgICBpZiAodGhpcy5fdGltZXIpIHtcbiAgICAgICAgICAgIHRoaXMuX3RpbWVyLnN0b3AoKTtcbiAgICAgICAgICAgIHRoaXMuX3RpbWVyID0gbnVsbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKiBNYWtlIHRoZSB0d2VlbiBza2lwIHRvIHRoZSBlbmQuICovXG4gICAgcHVibGljIHNraXBUb0VuZCgpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuX3RpbWVyKSB7XG4gICAgICAgICAgICB0aGlzLmhhbmRsZVRpY2sodGhpcy5kdXJhdGlvbiAtIHRoaXMuX3Bvc2l0aW9uKTtcbiAgICAgICAgICAgIHRoaXMuc3RvcCgpO1xuICAgICAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMuaGFuZGxlQ29tcGxldGVkKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuLyoqXG4gKiBBIHR3ZWVuIHRoYXQgcnVucyBpdCdzIGNoaWxkIHR3ZWVucyBpbiBwYXJhbGxlbC5cbiAqL1xuZXhwb3J0IGNsYXNzIFBhcmFsbGVsVHdlZW4gZXh0ZW5kcyBUd2VlbjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4ge1xuICAgIHB1YmxpYyBjaGlsZHJlbjogVHdlZW5MaWtlW107XG5cbiAgICBwdWJsaWMgY29uc3RydWN0b3IoLi4uY2hpbGRyZW46IFR3ZWVuTGlrZVtdKSB7XG4gICAgICAgIHN1cGVyKHt9KTtcblxuICAgICAgICB0aGlzLmNoaWxkcmVuID0gY2hpbGRyZW47XG4gICAgICAgIHRoaXMuX2R1cmF0aW9uID0gY2hpbGRyZW4ucmVkdWNlKChkdXJhdGlvbiwgY2hpbGQpID0+IHtcbiAgICAgICAgICAgIHJldHVybiBNYXRoLm1heChkdXJhdGlvbiwgY2hpbGQuZHVyYXRpb24pO1xuICAgICAgICB9LCAwKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgdG8oKTogbmV2ZXIge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDYW4ndCB1c2UgUGFyYWxsZWxUd2Vlbi50bygpXCIpO1xuICAgIH1cbiAgICBwdWJsaWMgd2FpdCgpOiBuZXZlciB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkNhbid0IHVzZSBQYXJhbGxlbFR3ZWVuLndhaXQoKVwiKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBSZXNldCB0aGUgdHdlZW4gYmFjayB0byBpdHMgc3RhcnRpbmcgcG9zaXRpb24uXG4gICAgICpcbiAgICAgKiAqKk5vdGUqKjogVGhpcyB3aWxsIG5vdCBjaGFuZ2UgYW55IHByb3BlcnRpZXMgb24gdGhlIHRhcmdldC5cbiAgICAgKi9cbiAgICBwdWJsaWMgcmVzZXQoKTogdGhpcyB7XG4gICAgICAgIHN1cGVyLnJlc2V0KCk7XG5cbiAgICAgICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uIChjKSB7XG4gICAgICAgICAgICBjLnJlc2V0KCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cblxuICAgIC8qKiBAcHJpdmF0ZSAqL1xuICAgIHB1YmxpYyBoYW5kbGVUaWNrKGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgb2xkUG9zaXRpb24gPSB0aGlzLl9wb3NpdGlvbjtcbiAgICAgICAgY29uc3QgdHdlZW5Qb3NpdGlvbiA9IG9sZFBvc2l0aW9uICsgZGVsdGE7XG5cbiAgICAgICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjKSA9PiBjLmhhbmRsZVRpY2soZGVsdGEpKTtcblxuICAgICAgICB0aGlzLl9wb3NpdGlvbiA9IHR3ZWVuUG9zaXRpb247XG5cbiAgICAgICAgdGhpcy50cmlnZ2VyKFwidGlja1wiLCB0aGlzKTtcblxuICAgICAgICBpZiAodHdlZW5Qb3NpdGlvbiA+IHRoaXMuZHVyYXRpb24pIHtcbiAgICAgICAgICAgIGlmICh0aGlzLl90aW1lcikge1xuICAgICAgICAgICAgICAgIHRoaXMuX3RpbWVyLnN0b3AoKTtcbiAgICAgICAgICAgICAgICB0aGlzLl90aW1lciA9IG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5oYW5kbGVDb21wbGV0ZWQpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5pbnRlcmZhY2UgU2VyaWVzVHdlZW5JdGVtIHtcbiAgICBzdGFydFRpbWU6IG51bWJlcjtcbiAgICBlbmRUaW1lOiBudW1iZXI7XG4gICAgZHVyYXRpb246IG51bWJlcjtcbiAgICBpbnN0OiBUd2Vlbkxpa2U7XG59XG5cbi8qKlxuICogQSB0d2VlbiB0aGF0IHJ1bnMgaXQncyBjaGlsZCB0d2VlbnMgb25lIGFmdGVyIHRoZSBvdGhlci5cbiAqL1xuZXhwb3J0IGNsYXNzIFNlcmllc1R3ZWVuIGV4dGVuZHMgVHdlZW48UmVjb3JkPHN0cmluZywgdW5rbm93bj4+IHtcbiAgICBwcml2YXRlIGNoaWxkcmVuOiBTZXJpZXNUd2Vlbkl0ZW1bXTtcblxuICAgIHB1YmxpYyBjb25zdHJ1Y3RvciguLi5jaGlsZHJlbjogVHdlZW5MaWtlW10pIHtcbiAgICAgICAgc3VwZXIoe30pO1xuXG4gICAgICAgIGxldCBsYXN0SXRlbTogU2VyaWVzVHdlZW5JdGVtID0gbnVsbDtcbiAgICAgICAgdGhpcy5jaGlsZHJlbiA9IGNoaWxkcmVuLm1hcCgoYykgPT4ge1xuICAgICAgICAgICAgY29uc3Qgc3RhcnRUaW1lID0gbGFzdEl0ZW0gPyBsYXN0SXRlbS5lbmRUaW1lIDogMDtcbiAgICAgICAgICAgIGxhc3RJdGVtID0ge1xuICAgICAgICAgICAgICAgIHN0YXJ0VGltZTogc3RhcnRUaW1lLFxuICAgICAgICAgICAgICAgIGVuZFRpbWU6IHN0YXJ0VGltZSArIGMuZHVyYXRpb24sXG4gICAgICAgICAgICAgICAgZHVyYXRpb246IGMuZHVyYXRpb24sXG4gICAgICAgICAgICAgICAgaW5zdDogYyxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICByZXR1cm4gbGFzdEl0ZW07XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuX2R1cmF0aW9uID0gdGhpcy5jaGlsZHJlblt0aGlzLmNoaWxkcmVuLmxlbmd0aCAtIDFdLmVuZFRpbWU7XG4gICAgfVxuXG4gICAgcHVibGljIHRvKCk6IG5ldmVyIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiQ2FuJ3QgdXNlIFNlcmllc1R3ZWVuLnRvKClcIik7XG4gICAgfVxuICAgIHB1YmxpYyB3YWl0KCk6IG5ldmVyIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiQ2FuJ3QgdXNlIFNlcmllc1R3ZWVuLndhaXQoKVwiKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBSZXNldCB0aGUgdHdlZW4gYmFjayB0byBpdHMgc3RhcnRpbmcgcG9zaXRpb24uXG4gICAgICpcbiAgICAgKiAqKk5vdGUqKjogVGhpcyB3aWxsIG5vdCBjaGFuZ2UgYW55IHByb3BlcnRpZXMgb24gdGhlIHRhcmdldC5cbiAgICAgKi9cbiAgICBwdWJsaWMgcmVzZXQoKTogdGhpcyB7XG4gICAgICAgIHN1cGVyLnJlc2V0KCk7XG5cbiAgICAgICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uIChjKSB7XG4gICAgICAgICAgICBjLmluc3QucmVzZXQoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuXG4gICAgLyoqIEBwcml2YXRlICovXG4gICAgcHVibGljIGhhbmRsZVRpY2soZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBjb25zdCBvbGRQb3NpdGlvbiA9IHRoaXMuX3Bvc2l0aW9uO1xuICAgICAgICBjb25zdCBuZXdQb3NpdGlvbiA9IG9sZFBvc2l0aW9uICsgZGVsdGE7XG5cbiAgICAgICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjKSA9PiB7XG4gICAgICAgICAgICBpZiAoYy5zdGFydFRpbWUgPD0gbmV3UG9zaXRpb24gJiYgYy5lbmRUaW1lID49IG5ld1Bvc2l0aW9uKSB7XG4gICAgICAgICAgICAgICAgaWYgKGMuc3RhcnRUaW1lID4gb2xkUG9zaXRpb24pIHtcbiAgICAgICAgICAgICAgICAgICAgYy5pbnN0LnJlc2V0KCk7XG4gICAgICAgICAgICAgICAgICAgIGMuaW5zdC5oYW5kbGVUaWNrKG5ld1Bvc2l0aW9uIC0gYy5zdGFydFRpbWUpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGMuaW5zdC5oYW5kbGVUaWNrKGRlbHRhKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGMuZW5kVGltZSA8IG5ld1Bvc2l0aW9uICYmIGMuZW5kVGltZSA+IG9sZFBvc2l0aW9uKSB7XG4gICAgICAgICAgICAgICAgYy5pbnN0LmhhbmRsZVRpY2soZGVsdGEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLl9wb3NpdGlvbiA9IG5ld1Bvc2l0aW9uO1xuXG4gICAgICAgIHRoaXMudHJpZ2dlcihcInRpY2tcIiwgdGhpcyk7XG5cbiAgICAgICAgaWYgKG5ld1Bvc2l0aW9uID4gdGhpcy5kdXJhdGlvbikge1xuICAgICAgICAgICAgaWYgKHRoaXMuX3RpbWVyKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5fdGltZXIuc3RvcCgpO1xuICAgICAgICAgICAgICAgIHRoaXMuX3RpbWVyID0gbnVsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aGlzLmhhbmRsZUNvbXBsZXRlZCk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8qKiBDcmVhdGUgYSBuZXcgW1tUd2Vlbl1dIHdpdGggdGhlIGdpdmVuIHRhcmdldC5cbiAqXG4gKiBFeGFtcGxlOlxuICogYGBganNcbiAqIGNvbnN0IG15VHdlZW4gPSB0d2Vlbih7YTogMH0pXG4gKiAgICAgLnRvKHthOiAxMH0sIDUwMCwgRWFzaW5nLmVhc2VJbk91dClcbiAqICAgICAucnVuKCk7XG4gKiBgYGBcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHR3ZWVuPFQgZXh0ZW5kcyBUd2VlbmFibGU+KHRhcmdldDogVCk6IFR3ZWVuPFQ+IHtcbiAgICByZXR1cm4gbmV3IFR3ZWVuPFQ+KHRhcmdldCk7XG59XG5cbi8qKiBDcmVhdGUgYSBuZXcgW1tTZXJpZXNUd2Vlbl1dIHdpdGggdGhlIGdpdmVuIHR3ZWVucy4gQSBzZXJpZXMgdHdlZW4gcnVuc1xuICogZWFjaCBjaGlsZCB0d2VlbiBvbmUgYWZ0ZXIgdGhlIG90aGVyLlxuICpcbiAqIEV4YW1wbGU6XG4gKiBgYGBqc1xuICogY29uc3QgbXlTZXJpZXNUd2VlbiA9IHNlcmllcyhcbiAqICAgICB0d2VlbjEsXG4gKiAgICAgdHdlZW4yXG4gKiApLnJ1bigpO1xuICogYGBgXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXJpZXMoLi4uY2hpbGRyZW46IFR3ZWVuTGlrZVtdKTogU2VyaWVzVHdlZW4ge1xuICAgIHJldHVybiBuZXcgU2VyaWVzVHdlZW4oLi4uY2hpbGRyZW4pO1xufVxuXG4vKiogQ3JlYXRlIGEgbmV3IFtbUGFyYWxsZWxUd2Vlbl1dIHdpdGggdGhlIGdpdmVuIHR3ZWVucy4gQSBwYXJhbGxlbCB0d2VlbiBydW5zXG4gKiBlYWNoIGNoaWxkIHR3ZWVuIGF0IHRoZSBzYW1lIHRpbWUgYXMgb25lIGFub3RoZXIuXG4gKlxuICogRXhhbXBsZTpcbiAqIGBgYGpzXG4gKiBjb25zdCBteVBhcmFsbGVsVHdlZW4gPSBwYXJhbGxlbChcbiAqICAgICB0d2VlbjEsXG4gKiAgICAgdHdlZW4yXG4gKiApLnJ1bigpO1xuICogYGBgXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJhbGxlbCguLi5jaGlsZHJlbjogVHdlZW5MaWtlW10pOiBQYXJhbGxlbFR3ZWVuIHtcbiAgICByZXR1cm4gbmV3IFBhcmFsbGVsVHdlZW4oLi4uY2hpbGRyZW4pO1xufVxuXG4vKiogQW4gb2JqZWN0IHRoYXQgY29udGFpbnMgYWxsIG9mIHRoZSBidWlsdC1pbiBlYXNpbmcgZnVuY3Rpb25zLlxuICpcbiAqIEV4YW1wbGU6XG4gKiBgYGBqc1xuICogY29uc3QgbXlUd2VlbiA9IHR3ZWVuKHthOiAwfSlcbiAqICAgICAudG8oe2E6IDEwfSwgNTAwLCBFYXNpbmcuZWFzZUluT3V0KVxuICogICAgIC5ydW4oKTtcbiAqIGBgYFxuICovXG5cbi8qKiBDcmVhdGUgYW4gZWFzaW5nIGZ1bmN0aW9uIGZyb20gYSBjdWJpYyBiZXppZXIgY3VydmUuXG4gKlxuICogU2VlIGh0dHBzOi8vY3ViaWMtYmV6aWVyLmNvbS8gZm9yIGhlbHAgY3JlYXRlaW5nIHRoZSBjb250cm9sIHBvaW50cy5cbiAqXG4gKiBAcGFyYW0geDEgeCB2YWx1ZSBvZiB0aGUgMXN0IGNvbnRyb2wgcG9pbnRcbiAqIEBwYXJhbSB5MSB5IHZhbHVlIG9mIHRoZSAxc3QgY29udHJvbCBwb2ludFxuICogQHBhcmFtIHgyIHggdmFsdWUgb2YgdGhlIDJuZCBjb250cm9sIHBvaW50XG4gKiBAcGFyYW0geTIgeSB2YWx1ZSBvZiB0aGUgMm5kIGNvbnRyb2wgcG9pbnRcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGN1YmljQmV6aWVyKHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIpOiBFYXNpbmdGdW5jdGlvbiB7XG4gICAgY29uc3QgY3ViaWNCZXppZXIgPSBuZXcgQ3ViaWNCZXppZXIoeDEsIHkxLCB4MiwgeTIpO1xuICAgIHJldHVybiAoeCkgPT4gY3ViaWNCZXppZXIueSh4KTtcbn1cblxuZXhwb3J0IGRlZmF1bHQge1xuICAgIHR3ZWVuOiB0d2VlbixcbiAgICBzZXJpZXM6IHNlcmllcyxcbiAgICBwYXJhbGxlbDogcGFyYWxsZWwsXG4gICAgRWFzaW5nOiBFYXNpbmcsXG59O1xuIl19

        Object.defineProperties(exports, {
            Tween: {
                'get': function() {
                    return Tween;
                },
                enumerable: true
            },
            ParallelTween: {
                'get': function() {
                    return ParallelTween;
                },
                enumerable: true
            },
            SeriesTween: {
                'get': function() {
                    return SeriesTween;
                },
                enumerable: true
            },
            tween: {
                value: tween,
                enumerable: true
            },
            series: {
                value: series,
                enumerable: true
            },
            parallel: {
                value: parallel,
                enumerable: true
            },
            cubicBezier: {
                value: cubicBezier,
                enumerable: true
            },
            default: {
                value: DEFAULT_EXPORT,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/tween", ["@rmlibrary/tween/src/index.js"], function(d) {
        return d;
    });
    define("@rmlibrary/tween/src/index.js", function(require, exports, module) {
        var easingjs = require("./easing.js")
        var tweenjs = require("./tween.js")
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9pbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxjQUFjLGFBQWEsQ0FBQztBQUM1QixjQUFjLFlBQVksQ0FBQyIsImZpbGUiOiJzcmMvaW5kZXguanMiLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgKiBmcm9tIFwiLi9lYXNpbmcuanNcIjtcbmV4cG9ydCAqIGZyb20gXCIuL3R3ZWVuLmpzXCI7XG4iXX0=

        Object.defineProperties(exports, {

        });

        function exportAll(o) {
            Object.keys(o).forEach(function(k) {
                k !== "default" && k !== "__esModule" && Object.defineProperty(exports, k, {
                    enumerable: true,
                    get: function() {
                        return o[k];
                    }
                })
            })
        }
        exportAll(easingjs);
        exportAll(tweenjs);
    });
    define("@rmlibrary/graph/src/animation.js", function(require, exports, module) {
        var __spreadArrays = (this && this.__spreadArrays) || function() {
            var arguments$1 = arguments;

            for (var s = 0, i = 0, il = arguments.length; i < il; i++) {
                s += arguments$1[i].length;
            }
            for (var r = Array(s), k = 0, i = 0; i < il; i++) {
                for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) {
                    r[k] = a[j];
                }
            }
            return r;
        };
        /* eslint-disable @typescript-eslint/no-unused-vars */
        var graphjs = require("./graph.js")
        var rmlibrary_tween = require("@rmlibrary/tween")

        function draw(dataSet, options, css, canvas) {
            var ctx = canvas.getContext("2d");
            var w = canvas.width;
            var h = canvas.height;
            var barSetsToDraw = dataSet.filter(function(data) {
                return graphjs.isBar(data);
            }).length;
            var hasBars = barSetsToDraw > 0 ? true : false;
            var currBar = 0;
            ctx.clearRect(0, 0, w, h);
            // Apply canvas styles
            ctx.fillStyle = css.canvasCss.colour || "transparent";
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = css.canvasCss.border && css.canvasCss.border.colour ? css.canvasCss.border.colour : "transparent";
            ctx.lineWidth = css.canvasCss.border && css.canvasCss.border.width ? css.canvasCss.border.width : 1;
            ctx.strokeRect(0, 0, w, h);
            var offset = {};
            canvas.pathList = [];
            if (graphjs.isIEorOldEdge()) {
                canvas.iePathList = [];
            }
            if (options.axisOptions.yAxis.offset) {
                offset.y = options.axisOptions.yAxis.offset;
            }
            if (options.axisOptions.xAxis.offset) {
                offset.x = options.axisOptions.xAxis.offset;
            }
            if (!options.pixelRatio) {
                options.pixelRatio = 1;
            }
            graphjs.drawGrid(ctx, w, h, css.axisCss, css.canvasCss.padding, options.axisOptions, hasBars, offset);
            var shouldDrawXAxis = options.axisOptions.xAxis.drawAxisLine;
            if (typeof shouldDrawXAxis !== "boolean") {
                shouldDrawXAxis = true;
            }
            var shouldDrawYAxis = options.axisOptions.yAxis.drawAxisLine;
            if (typeof shouldDrawYAxis !== "boolean") {
                shouldDrawYAxis = true;
            }
            if (options.axisOptions.xAxis.drawAxisLine || shouldDrawXAxis) {
                graphjs.drawXAxis(ctx, w, h, css.axisCss, css.canvasCss.padding);
            }
            if (options.axisOptions.yAxis.drawAxisLine || shouldDrawYAxis) {
                graphjs.drawYAxis(ctx, w, h, css.axisCss, css.canvasCss.padding);
            }
            dataSet.forEach(function(currSeries) {
                var series = currSeries;
                if (graphjs.isLine(currSeries)) {
                    graphjs.drawLine(ctx, w, h, currSeries.points, css.canvasCss.padding, currSeries, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                } else if (graphjs.isBar(currSeries)) {
                    graphjs.drawBars(ctx, w, h, currSeries, css.canvasCss.padding, barSetsToDraw, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.pixelRatio, currBar, offset);
                } else {
                    // Calculating the relative x and y values in the graph
                    var xTicks = options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks;
                    var yTicks = options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks;
                    var xRange = options.axisOptions.xAxis.range;
                    var yRange = options.axisOptions.yAxis.range;
                    var padding = css.canvasCss.padding;
                    var xInterval = hasBars ? (w - padding.left - padding.right) / xTicks : 0; // pixels between each x tick
                    var yInterval = (h - padding.top - padding.bottom) / (yTicks - 1); // pixels between each y tick
                    var xGap = xRange ?
                        (w - padding.left - padding.right - xInterval) / (xRange[1] - xRange[0]) :
                        (w - padding.left - padding.right - xInterval) / (xTicks - 1); // pixels per each 1 metric
                    var yGap = (h - padding.top - padding.bottom) / (yRange[1] - yRange[0]); // Pixels between each x tick
                    var xAlign = hasBars ? (w - padding.left - padding.right) / xTicks / 2 : 0; // Draws points according to x-axis alignment for bar graphs
                    var xOffset = xRange ? xRange[0] * xGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
                    var halfGapVal = yInterval / 2; // number of pixels for half a gap space between two ticks
                    var yBottomOffset = offset && offset.y && (offset.y === "both" || offset.y === "bottom") ? halfGapVal : 0;
                    var yTopOffset = offset && offset.y && (offset.y === "both" || offset.y === "top") ? halfGapVal : 0;
                    yGap = (h - padding.top - padding.bottom - (yBottomOffset + yTopOffset)) / (yRange[1] - yRange[0]);
                    var yOffset = yRange ? yRange[0] * yGap : 0; // finds the offset amount in pixels from 0 (used for when range min isn't 0)
                    var currX = Math.round(padding.left + series.points[0].x * xGap + xAlign - xOffset);
                    var currY = Math.round(h - padding.bottom - series.points[0].y * yGap + yOffset - yBottomOffset);
                    graphjs.drawDashedLine(ctx, w, h, css.canvasCss.padding, currX, currY, series.points[0], currSeries.css.colour, currSeries.css.width, currSeries.css.shadow, currSeries.dashLength, currSeries.dashSpaceLength, currSeries.isHorizontal, options.pixelRatio, series.enableLineHover);
                    if (series.points[0].drawCallback) {
                        series.points[0].drawCallback(ctx, currX, currY, 0, 0);
                    }
                }
                if (!graphjs.isLine(currSeries) && !graphjs.isDashedLine(currSeries)) {
                    currBar++;
                }
            });
            if (css.axisCss.noGraphOutsideAxis) {
                var shouldFillOutsideX = css.axisCss.noGraphOutsideAxis.y ? css.axisCss.noGraphOutsideAxis.x : false;
                var shouldFillOutsideY = css.axisCss.noGraphOutsideAxis.y ? css.axisCss.noGraphOutsideAxis.y : false;
                graphjs.fillPartsOutsideGraph(ctx, h, w, css.canvasCss.padding, shouldFillOutsideY, shouldFillOutsideX);
                if (shouldFillOutsideY && shouldDrawYAxis) {
                    graphjs.drawYAxis(ctx, w, h, css.axisCss, css.canvasCss.padding);
                }
                if (shouldFillOutsideX && shouldDrawXAxis) {
                    graphjs.drawXAxis(ctx, w, h, css.axisCss, css.canvasCss.padding);
                }
            }
            dataSet.forEach(function(currSeries) {
                if (graphjs.isLine(currSeries)) {
                    graphjs.drawPoints(ctx, w, h, currSeries.points, css.canvasCss.padding, currSeries, options.axisOptions.xAxis.clusterNames ?
                        options.axisOptions.xAxis.clusterNames.length :
                        options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                        options.axisOptions.yAxis.clusterNames.length :
                        options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                    if (graphjs.isIEorOldEdge()) {
                        graphjs.createLinePath(ctx, w, h, currSeries.points, css.canvasCss.padding, currSeries, options.axisOptions.xAxis.clusterNames ?
                            options.axisOptions.xAxis.clusterNames.length :
                            options.axisOptions.xAxis.ticks, options.axisOptions.yAxis.clusterNames ?
                            options.axisOptions.yAxis.clusterNames.length :
                            options.axisOptions.yAxis.ticks, options.axisOptions.xAxis.range, options.axisOptions.yAxis.range, options.pixelRatio, hasBars, offset);
                    }
                }
            });
            graphjs.drawAxesTicks(ctx, w, h, css.axisCss, css.canvasCss.padding, options.axisOptions, hasBars, offset);
            graphjs.drawTitles(ctx, w, h, css.canvasCss.padding, css.titleCss, css.axisCss, options.title, options.axisOptions.xAxis.name, options.axisOptions.yAxis.name);
        }

        function createGraphAnimator(animationOptions, canvas) {
            return function(newOptions, newCss, oldDataSet, newDataSet) {
                // Setup Tweens
                var newTween = animationOptions.leftToRightAnimation ?
                    rmlibrary_tween.parallel.apply(void 0, newDataSet.map(function(dataset, i) {
                        var maxLength = Math.max(dataset.points.length, oldDataSet[i].points.length);
                        var points = [];
                        if (dataset.animate) {
                            for (var index = 0; index < maxLength; index++) {
                                var newPoint = dataset.points[0];
                                var drawCallback = newPoint && newPoint.drawCallback;
                                points.push(new graphjs.Point(newPoint.x, newPoint.y, drawCallback));
                            }
                            oldDataSet[i].points = points;
                        }
                        return rmlibrary_tween.parallel.apply(void 0, oldDataSet[i].points.map(function(oldPoint, index) {
                            var tw = rmlibrary_tween.tween(oldPoint);
                            if (dataset.animate) {
                                for (var i_1 = 1; i_1 <= index; i_1++) {
                                    var pt = dataset.points[i_1];
                                    if (!pt) {
                                        pt = new graphjs.Point(oldPoint.x, 0);
                                    }
                                    tw.to({
                                        x: pt.x,
                                        y: pt.y
                                    }, animationOptions.animSpeed, rmlibrary_tween.Easing.easeInOut);
                                }
                            }
                            return tw;
                        }));
                    })) : rmlibrary_tween.parallel.apply(void 0, __spreadArrays(newDataSet.map(function(series, i) {
                        var maxLength = Math.max(series.points.length, oldDataSet[i].points.length);
                        var newPoints = [];
                        for (var index = 0; index < maxLength; index++) {
                            var newPoint = series.points[index];
                            var oldPoint = oldDataSet[i].points[index];
                            var drawCallback = newPoint && newPoint.drawCallback;
                            if (oldPoint) {
                                newPoints.push(new graphjs.Point(oldPoint.x, oldPoint.y, drawCallback));
                            } else {
                                newPoints.push(new graphjs.Point(newPoint.x, 0, drawCallback));
                            }
                        }
                        oldDataSet[i].points = newPoints;
                        return rmlibrary_tween.parallel.apply(void 0, oldDataSet[i].points.map(function(oldPoint, index) {
                            var newPoint = series.points[index];
                            if (!newPoint) {
                                newPoint = new graphjs.Point(oldPoint.x, 0);
                            }
                            return rmlibrary_tween.tween(oldPoint).to({
                                x: newPoint.x,
                                y: newPoint.y
                            }, animationOptions.animSpeed, rmlibrary_tween.Easing.easeInOut);
                        }));
                    }), newDataSet.map(function(series, i) {
                        return rmlibrary_tween.parallel(rmlibrary_tween.tween(oldDataSet[i].css).to({
                            width: series.css.width
                        }, animationOptions.animSpeed, rmlibrary_tween.Easing.easeInOut));
                    }), newDataSet.map(function(series, i) {
                        if (!series.css.shadow) {
                            series.css.shadow = {
                                blur: 0,
                                shadowColor: "#000000",
                                shadowOffsetX: 0,
                                shadowOffsetY: 0,
                            };
                        }
                        var oldShadow = {
                            blur: oldDataSet[i].css.shadow ? oldDataSet[i].css.shadow.blur : series.css.shadow.blur,
                            shadowColor: series.css.shadow.shadowColor,
                            shadowOffsetX: oldDataSet[i].css.shadow ?
                                oldDataSet[i].css.shadow.shadowOffsetX : series.css.shadow.shadowOffsetX,
                            shadowOffsetY: oldDataSet[i].css.shadow ?
                                oldDataSet[i].css.shadow.shadowOffsetY : series.css.shadow.shadowOffsetY,
                        };
                        oldDataSet[i].css.shadow = oldShadow;
                        return rmlibrary_tween.parallel(rmlibrary_tween.tween(oldShadow).to({
                            blur: series.css.shadow.blur,
                            shadowOffsetX: series.css.shadow.shadowOffsetX,
                            shadowOffsetY: series.css.shadow.shadowOffsetY,
                        }, animationOptions.animSpeed, rmlibrary_tween.Easing.easeInOut));
                    })));
                newTween.on("tick", function() {
                    draw(oldDataSet, newOptions, newCss, canvas);
                });
                newTween.run().then(function() {
                    draw(newDataSet, newOptions, newCss, canvas);
                });
                return new Promise(function(resolve) {
                    resolve();
                });
            };
        }
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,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IiwiZmlsZSI6InNyYy9hbmltYXRpb24uanMiLCJzb3VyY2VzQ29udGVudCI6WyIvKiBlc2xpbnQtZGlzYWJsZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tdW51c2VkLXZhcnMgKi9cbmltcG9ydCB7XG4gICAgQXhpc09mZnNldCxcbiAgICBDdXN0b21IVE1MQ2FudmFzRWxlbWVudCxcbiAgICBJQmFyLFxuICAgIElDc3MsXG4gICAgSURhc2hlZExpbmUsXG4gICAgSUdyYXBoT3B0aW9ucyxcbiAgICBJTGluZSxcbiAgICBQb2ludCxcbiAgICBjcmVhdGVMaW5lUGF0aCxcbiAgICBkcmF3QXhlc1RpY2tzLFxuICAgIGRyYXdCYXJzLFxuICAgIGRyYXdEYXNoZWRMaW5lLFxuICAgIGRyYXdHcmlkLFxuICAgIGRyYXdMaW5lLFxuICAgIGRyYXdQb2ludHMsXG4gICAgZHJhd1RpdGxlcyxcbiAgICBkcmF3WEF4aXMsXG4gICAgZHJhd1lBeGlzLFxuICAgIGZpbGxQYXJ0c091dHNpZGVHcmFwaCxcbiAgICBpc0JhcixcbiAgICBpc0Rhc2hlZExpbmUsXG4gICAgaXNJRW9yT2xkRWRnZSxcbiAgICBpc0xpbmUsXG59IGZyb20gXCIuL2dyYXBoLmpzXCI7XG5pbXBvcnQgeyBFYXNpbmcsIFBhcmFsbGVsVHdlZW4sIHBhcmFsbGVsLCBzZXJpZXMsIHR3ZWVuIH0gZnJvbSBcIkBybWxpYnJhcnkvdHdlZW5cIjtcblxuaW50ZXJmYWNlIEdyYXBoQW5pbWF0b3JPcHRpb25zIHtcbiAgICAvLyBUSEVTRSBPUFRJT05TIENBTiBCRSBXSEFURVZFUiBZT1UgVEhJTksgTUFLRVMgU0VOU0UuXG4gICAgYW5pbVNwZWVkOiBudW1iZXI7XG4gICAgbGVmdFRvUmlnaHRBbmltYXRpb24/OiBib29sZWFuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZHJhdyhcbiAgICBkYXRhU2V0OiAoSUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmUpW10sXG4gICAgb3B0aW9uczogSUdyYXBoT3B0aW9ucyxcbiAgICBjc3M6IElDc3MsXG4gICAgY2FudmFzOiBDdXN0b21IVE1MQ2FudmFzRWxlbWVudCxcbik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIik7XG4gICAgY29uc3QgdyA9IGNhbnZhcy53aWR0aDtcbiAgICBjb25zdCBoID0gY2FudmFzLmhlaWdodDtcbiAgICBjb25zdCBiYXJTZXRzVG9EcmF3ID0gZGF0YVNldC5maWx0ZXIoKGRhdGEpID0+IGlzQmFyKGRhdGEpKS5sZW5ndGg7XG4gICAgY29uc3QgaGFzQmFycyA9IGJhclNldHNUb0RyYXcgPiAwID8gdHJ1ZSA6IGZhbHNlO1xuICAgIGxldCBjdXJyQmFyID0gMDtcblxuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XG4gICAgLy8gQXBwbHkgY2FudmFzIHN0eWxlc1xuICAgIGN0eC5maWxsU3R5bGUgPSBjc3MuY2FudmFzQ3NzLmNvbG91ciB8fCBcInRyYW5zcGFyZW50XCI7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gY3NzLmNhbnZhc0Nzcy5ib3JkZXIgJiYgY3NzLmNhbnZhc0Nzcy5ib3JkZXIuY29sb3VyID8gY3NzLmNhbnZhc0Nzcy5ib3JkZXIuY29sb3VyIDogXCJ0cmFuc3BhcmVudFwiO1xuICAgIGN0eC5saW5lV2lkdGggPSBjc3MuY2FudmFzQ3NzLmJvcmRlciAmJiBjc3MuY2FudmFzQ3NzLmJvcmRlci53aWR0aCA/IGNzcy5jYW52YXNDc3MuYm9yZGVyLndpZHRoIDogMTtcbiAgICBjdHguc3Ryb2tlUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGNvbnN0IG9mZnNldDogQXhpc09mZnNldCA9IHt9O1xuXG4gICAgY2FudmFzLnBhdGhMaXN0ID0gW107XG5cbiAgICBpZiAoaXNJRW9yT2xkRWRnZSgpKSB7XG4gICAgICAgIGNhbnZhcy5pZVBhdGhMaXN0ID0gW107XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMub2Zmc2V0KSB7XG4gICAgICAgIG9mZnNldC55ID0gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5vZmZzZXQ7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMub2Zmc2V0KSB7XG4gICAgICAgIG9mZnNldC54ID0gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5vZmZzZXQ7XG4gICAgfVxuXG4gICAgaWYgKCFvcHRpb25zLnBpeGVsUmF0aW8pIHtcbiAgICAgICAgb3B0aW9ucy5waXhlbFJhdGlvID0gMTtcbiAgICB9XG5cbiAgICBkcmF3R3JpZChjdHgsIHcsIGgsIGNzcy5heGlzQ3NzLCBjc3MuY2FudmFzQ3NzLnBhZGRpbmcsIG9wdGlvbnMuYXhpc09wdGlvbnMsIGhhc0JhcnMsIG9mZnNldCk7XG5cbiAgICBsZXQgc2hvdWxkRHJhd1hBeGlzID0gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5kcmF3QXhpc0xpbmU7XG4gICAgaWYgKHR5cGVvZiBzaG91bGREcmF3WEF4aXMgIT09IFwiYm9vbGVhblwiKSBzaG91bGREcmF3WEF4aXMgPSB0cnVlO1xuXG4gICAgbGV0IHNob3VsZERyYXdZQXhpcyA9IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuZHJhd0F4aXNMaW5lO1xuICAgIGlmICh0eXBlb2Ygc2hvdWxkRHJhd1lBeGlzICE9PSBcImJvb2xlYW5cIikgc2hvdWxkRHJhd1lBeGlzID0gdHJ1ZTtcblxuICAgIGlmIChvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmRyYXdBeGlzTGluZSB8fCBzaG91bGREcmF3WEF4aXMpIHtcbiAgICAgICAgZHJhd1hBeGlzKGN0eCwgdywgaCwgY3NzLmF4aXNDc3MsIGNzcy5jYW52YXNDc3MucGFkZGluZyk7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuZHJhd0F4aXNMaW5lIHx8IHNob3VsZERyYXdZQXhpcykge1xuICAgICAgICBkcmF3WUF4aXMoY3R4LCB3LCBoLCBjc3MuYXhpc0NzcywgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nKTtcbiAgICB9XG5cbiAgICBkYXRhU2V0LmZvckVhY2goKGN1cnJTZXJpZXMpID0+IHtcbiAgICAgICAgY29uc3Qgc2VyaWVzID0gY3VyclNlcmllcztcbiAgICAgICAgaWYgKGlzTGluZShjdXJyU2VyaWVzKSkge1xuICAgICAgICAgICAgZHJhd0xpbmUoXG4gICAgICAgICAgICAgICAgY3R4LFxuICAgICAgICAgICAgICAgIHcsXG4gICAgICAgICAgICAgICAgaCxcbiAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLnBvaW50cyxcbiAgICAgICAgICAgICAgICBjc3MuY2FudmFzQ3NzLnBhZGRpbmcsXG4gICAgICAgICAgICAgICAgY3VyclNlcmllcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnRpY2tzLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5yYW5nZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zLnBpeGVsUmF0aW8sXG4gICAgICAgICAgICAgICAgaGFzQmFycyxcbiAgICAgICAgICAgICAgICBvZmZzZXQsXG4gICAgICAgICAgICApO1xuICAgICAgICB9IGVsc2UgaWYgKGlzQmFyKGN1cnJTZXJpZXMpKSB7XG4gICAgICAgICAgICBkcmF3QmFycyhcbiAgICAgICAgICAgICAgICBjdHgsXG4gICAgICAgICAgICAgICAgdyxcbiAgICAgICAgICAgICAgICBoLFxuICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIGJhclNldHNUb0RyYXcsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5yYW5nZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnJhbmdlLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzXG4gICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy50aWNrcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICA/IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5waXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgIGN1cnJCYXIsXG4gICAgICAgICAgICAgICAgb2Zmc2V0LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIENhbGN1bGF0aW5nIHRoZSByZWxhdGl2ZSB4IGFuZCB5IHZhbHVlcyBpbiB0aGUgZ3JhcGhcbiAgICAgICAgICAgIGNvbnN0IHhUaWNrcyA9IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMuY2x1c3Rlck5hbWVzXG4gICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMudGlja3M7XG4gICAgICAgICAgICBjb25zdCB5VGlja3MgPSBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnlBeGlzLnRpY2tzO1xuICAgICAgICAgICAgY29uc3QgeFJhbmdlID0gb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5yYW5nZTtcbiAgICAgICAgICAgIGNvbnN0IHlSYW5nZSA9IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMucmFuZ2U7XG4gICAgICAgICAgICBjb25zdCBwYWRkaW5nID0gY3NzLmNhbnZhc0Nzcy5wYWRkaW5nO1xuXG4gICAgICAgICAgICBjb25zdCB4SW50ZXJ2YWwgPSBoYXNCYXJzID8gKHcgLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0KSAvIHhUaWNrcyA6IDA7IC8vIHBpeGVscyBiZXR3ZWVuIGVhY2ggeCB0aWNrXG4gICAgICAgICAgICBjb25zdCB5SW50ZXJ2YWwgPSAoaCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20pIC8gKHlUaWNrcyAtIDEpOyAvLyBwaXhlbHMgYmV0d2VlbiBlYWNoIHkgdGlja1xuICAgICAgICAgICAgY29uc3QgeEdhcCA9IHhSYW5nZVxuICAgICAgICAgICAgICAgID8gKHcgLSBwYWRkaW5nLmxlZnQgLSBwYWRkaW5nLnJpZ2h0IC0geEludGVydmFsKSAvICh4UmFuZ2VbMV0gLSB4UmFuZ2VbMF0pXG4gICAgICAgICAgICAgICAgOiAodyAtIHBhZGRpbmcubGVmdCAtIHBhZGRpbmcucmlnaHQgLSB4SW50ZXJ2YWwpIC8gKHhUaWNrcyAtIDEpOyAvLyBwaXhlbHMgcGVyIGVhY2ggMSBtZXRyaWNcbiAgICAgICAgICAgIGxldCB5R2FwID0gKGggLSBwYWRkaW5nLnRvcCAtIHBhZGRpbmcuYm90dG9tKSAvICh5UmFuZ2VbMV0gLSB5UmFuZ2VbMF0pOyAvLyBQaXhlbHMgYmV0d2VlbiBlYWNoIHggdGlja1xuICAgICAgICAgICAgY29uc3QgeEFsaWduID0gaGFzQmFycyA/ICh3IC0gcGFkZGluZy5sZWZ0IC0gcGFkZGluZy5yaWdodCkgLyB4VGlja3MgLyAyIDogMDsgLy8gRHJhd3MgcG9pbnRzIGFjY29yZGluZyB0byB4LWF4aXMgYWxpZ25tZW50IGZvciBiYXIgZ3JhcGhzXG4gICAgICAgICAgICBjb25zdCB4T2Zmc2V0ID0geFJhbmdlID8geFJhbmdlWzBdICogeEdhcCA6IDA7IC8vIGZpbmRzIHRoZSBvZmZzZXQgYW1vdW50IGluIHBpeGVscyBmcm9tIDAgKHVzZWQgZm9yIHdoZW4gcmFuZ2UgbWluIGlzbid0IDApXG5cbiAgICAgICAgICAgIGNvbnN0IGhhbGZHYXBWYWwgPSB5SW50ZXJ2YWwgLyAyOyAvLyBudW1iZXIgb2YgcGl4ZWxzIGZvciBoYWxmIGEgZ2FwIHNwYWNlIGJldHdlZW4gdHdvIHRpY2tzXG4gICAgICAgICAgICBjb25zdCB5Qm90dG9tT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwiYm90dG9tXCIpID8gaGFsZkdhcFZhbCA6IDA7XG4gICAgICAgICAgICBjb25zdCB5VG9wT2Zmc2V0ID0gb2Zmc2V0ICYmIG9mZnNldC55ICYmIChvZmZzZXQueSA9PT0gXCJib3RoXCIgfHwgb2Zmc2V0LnkgPT09IFwidG9wXCIpID8gaGFsZkdhcFZhbCA6IDA7XG5cbiAgICAgICAgICAgIHlHYXAgPSAoaCAtIHBhZGRpbmcudG9wIC0gcGFkZGluZy5ib3R0b20gLSAoeUJvdHRvbU9mZnNldCArIHlUb3BPZmZzZXQpKSAvICh5UmFuZ2VbMV0gLSB5UmFuZ2VbMF0pO1xuICAgICAgICAgICAgY29uc3QgeU9mZnNldCA9IHlSYW5nZSA/IHlSYW5nZVswXSAqIHlHYXAgOiAwOyAvLyBmaW5kcyB0aGUgb2Zmc2V0IGFtb3VudCBpbiBwaXhlbHMgZnJvbSAwICh1c2VkIGZvciB3aGVuIHJhbmdlIG1pbiBpc24ndCAwKVxuXG4gICAgICAgICAgICBjb25zdCBjdXJyWCA9IE1hdGgucm91bmQocGFkZGluZy5sZWZ0ICsgc2VyaWVzLnBvaW50c1swXS54ICogeEdhcCArIHhBbGlnbiAtIHhPZmZzZXQpO1xuICAgICAgICAgICAgY29uc3QgY3VyclkgPSBNYXRoLnJvdW5kKGggLSBwYWRkaW5nLmJvdHRvbSAtIHNlcmllcy5wb2ludHNbMF0ueSAqIHlHYXAgKyB5T2Zmc2V0IC0geUJvdHRvbU9mZnNldCk7XG5cbiAgICAgICAgICAgIGRyYXdEYXNoZWRMaW5lKFxuICAgICAgICAgICAgICAgIGN0eCxcbiAgICAgICAgICAgICAgICB3LFxuICAgICAgICAgICAgICAgIGgsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIGN1cnJYLFxuICAgICAgICAgICAgICAgIGN1cnJZLFxuICAgICAgICAgICAgICAgIHNlcmllcy5wb2ludHNbMF0sXG4gICAgICAgICAgICAgICAgY3VyclNlcmllcy5jc3MuY29sb3VyLFxuICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMuY3NzLndpZHRoLFxuICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMuY3NzLnNoYWRvdyxcbiAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLmRhc2hMZW5ndGgsXG4gICAgICAgICAgICAgICAgY3VyclNlcmllcy5kYXNoU3BhY2VMZW5ndGgsXG4gICAgICAgICAgICAgICAgY3VyclNlcmllcy5pc0hvcml6b250YWwsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5waXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgIChzZXJpZXMgYXMgSURhc2hlZExpbmUpLmVuYWJsZUxpbmVIb3ZlcixcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGlmIChzZXJpZXMucG9pbnRzWzBdLmRyYXdDYWxsYmFjaykge1xuICAgICAgICAgICAgICAgIHNlcmllcy5wb2ludHNbMF0uZHJhd0NhbGxiYWNrKGN0eCwgY3VyclgsIGN1cnJZLCAwLCAwKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoIWlzTGluZShjdXJyU2VyaWVzKSAmJiAhaXNEYXNoZWRMaW5lKGN1cnJTZXJpZXMpKSBjdXJyQmFyKys7XG4gICAgfSk7XG5cbiAgICBpZiAoY3NzLmF4aXNDc3Mubm9HcmFwaE91dHNpZGVBeGlzKSB7XG4gICAgICAgIGNvbnN0IHNob3VsZEZpbGxPdXRzaWRlWCA9IGNzcy5heGlzQ3NzLm5vR3JhcGhPdXRzaWRlQXhpcy55ID8gY3NzLmF4aXNDc3Mubm9HcmFwaE91dHNpZGVBeGlzLnggOiBmYWxzZTtcbiAgICAgICAgY29uc3Qgc2hvdWxkRmlsbE91dHNpZGVZID0gY3NzLmF4aXNDc3Mubm9HcmFwaE91dHNpZGVBeGlzLnkgPyBjc3MuYXhpc0Nzcy5ub0dyYXBoT3V0c2lkZUF4aXMueSA6IGZhbHNlO1xuXG4gICAgICAgIGZpbGxQYXJ0c091dHNpZGVHcmFwaChjdHgsIGgsIHcsIGNzcy5jYW52YXNDc3MucGFkZGluZywgc2hvdWxkRmlsbE91dHNpZGVZLCBzaG91bGRGaWxsT3V0c2lkZVgpO1xuXG4gICAgICAgIGlmIChzaG91bGRGaWxsT3V0c2lkZVkgJiYgc2hvdWxkRHJhd1lBeGlzKSB7XG4gICAgICAgICAgICBkcmF3WUF4aXMoY3R4LCB3LCBoLCBjc3MuYXhpc0NzcywgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzaG91bGRGaWxsT3V0c2lkZVggJiYgc2hvdWxkRHJhd1hBeGlzKSB7XG4gICAgICAgICAgICBkcmF3WEF4aXMoY3R4LCB3LCBoLCBjc3MuYXhpc0NzcywgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGRhdGFTZXQuZm9yRWFjaCgoY3VyclNlcmllcykgPT4ge1xuICAgICAgICBpZiAoaXNMaW5lKGN1cnJTZXJpZXMpKSB7XG4gICAgICAgICAgICBkcmF3UG9pbnRzKFxuICAgICAgICAgICAgICAgIGN0eCxcbiAgICAgICAgICAgICAgICB3LFxuICAgICAgICAgICAgICAgIGgsXG4gICAgICAgICAgICAgICAgY3VyclNlcmllcy5wb2ludHMsXG4gICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgIGN1cnJTZXJpZXMsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgOiBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLnRpY2tzLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMuY2x1c3Rlck5hbWVzXG4gICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy50aWNrcyxcbiAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLnJhbmdlLFxuICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgb3B0aW9ucy5waXhlbFJhdGlvLFxuICAgICAgICAgICAgICAgIGhhc0JhcnMsXG4gICAgICAgICAgICAgICAgb2Zmc2V0LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChpc0lFb3JPbGRFZGdlKCkpIHtcbiAgICAgICAgICAgICAgICBjcmVhdGVMaW5lUGF0aChcbiAgICAgICAgICAgICAgICAgICAgY3R4LFxuICAgICAgICAgICAgICAgICAgICB3LFxuICAgICAgICAgICAgICAgICAgICBoLFxuICAgICAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLnBvaW50cyxcbiAgICAgICAgICAgICAgICAgICAgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLFxuICAgICAgICAgICAgICAgICAgICBjdXJyU2VyaWVzLFxuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lc1xuICAgICAgICAgICAgICAgICAgICAgICAgPyBvcHRpb25zLmF4aXNPcHRpb25zLnhBeGlzLmNsdXN0ZXJOYW1lcy5sZW5ndGhcbiAgICAgICAgICAgICAgICAgICAgICAgIDogb3B0aW9ucy5heGlzT3B0aW9ucy54QXhpcy50aWNrcyxcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXNcbiAgICAgICAgICAgICAgICAgICAgICAgID8gb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5jbHVzdGVyTmFtZXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgICAgICA6IG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMudGlja3MsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueUF4aXMucmFuZ2UsXG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucGl4ZWxSYXRpbyxcbiAgICAgICAgICAgICAgICAgICAgaGFzQmFycyxcbiAgICAgICAgICAgICAgICAgICAgb2Zmc2V0LFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9KTtcblxuICAgIGRyYXdBeGVzVGlja3MoY3R4LCB3LCBoLCBjc3MuYXhpc0NzcywgY3NzLmNhbnZhc0Nzcy5wYWRkaW5nLCBvcHRpb25zLmF4aXNPcHRpb25zLCBoYXNCYXJzLCBvZmZzZXQpO1xuXG4gICAgZHJhd1RpdGxlcyhcbiAgICAgICAgY3R4LFxuICAgICAgICB3LFxuICAgICAgICBoLFxuICAgICAgICBjc3MuY2FudmFzQ3NzLnBhZGRpbmcsXG4gICAgICAgIGNzcy50aXRsZUNzcyxcbiAgICAgICAgY3NzLmF4aXNDc3MsXG4gICAgICAgIG9wdGlvbnMudGl0bGUsXG4gICAgICAgIG9wdGlvbnMuYXhpc09wdGlvbnMueEF4aXMubmFtZSxcbiAgICAgICAgb3B0aW9ucy5heGlzT3B0aW9ucy55QXhpcy5uYW1lLFxuICAgICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVHcmFwaEFuaW1hdG9yKFxuICAgIGFuaW1hdGlvbk9wdGlvbnM6IEdyYXBoQW5pbWF0b3JPcHRpb25zLFxuICAgIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsXG4pOiAoXG4gICAgb3B0aW9uczogSUdyYXBoT3B0aW9ucyxcbiAgICBjc3M6IElDc3MsXG4gICAgb2xkRGF0YVNldDogKElMaW5lIHwgSUJhciB8IElEYXNoZWRMaW5lKVtdLFxuICAgIGRhdGFTZXQ6IChJTGluZSB8IElCYXIgfCBJRGFzaGVkTGluZSlbXSxcbikgPT4gUHJvbWlzZTx1bmtub3duPiB7XG4gICAgcmV0dXJuIChcbiAgICAgICAgbmV3T3B0aW9uczogSUdyYXBoT3B0aW9ucyxcbiAgICAgICAgbmV3Q3NzOiBJQ3NzLFxuICAgICAgICBvbGREYXRhU2V0OiAoSUxpbmUgfCBJQmFyIHwgSURhc2hlZExpbmUpW10sXG4gICAgICAgIG5ld0RhdGFTZXQ6IChJTGluZSB8IElCYXIgfCBJRGFzaGVkTGluZSlbXSxcbiAgICApOiBQcm9taXNlPHVua25vd24+ID0+IHtcbiAgICAgICAgLy8gU2V0dXAgVHdlZW5zXG4gICAgICAgIGNvbnN0IG5ld1R3ZWVuID0gYW5pbWF0aW9uT3B0aW9ucy5sZWZ0VG9SaWdodEFuaW1hdGlvblxuICAgICAgICAgICAgPyBwYXJhbGxlbChcbiAgICAgICAgICAgICAgICAgIC4uLm5ld0RhdGFTZXQubWFwKChkYXRhc2V0LCBpKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgY29uc3QgbWF4TGVuZ3RoID0gTWF0aC5tYXgoZGF0YXNldC5wb2ludHMubGVuZ3RoLCBvbGREYXRhU2V0W2ldLnBvaW50cy5sZW5ndGgpO1xuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHBvaW50cyA9IFtdO1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChkYXRhc2V0LmFuaW1hdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IG1heExlbmd0aDsgaW5kZXgrKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbmV3UG9pbnQgPSBkYXRhc2V0LnBvaW50c1swXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGRyYXdDYWxsYmFjayA9IG5ld1BvaW50ICYmIG5ld1BvaW50LmRyYXdDYWxsYmFjaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBvaW50cy5wdXNoKG5ldyBQb2ludChuZXdQb2ludC54LCBuZXdQb2ludC55LCBkcmF3Q2FsbGJhY2spKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBvbGREYXRhU2V0W2ldLnBvaW50cyA9IHBvaW50cztcbiAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcGFyYWxsZWwoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIC4uLm9sZERhdGFTZXRbaV0ucG9pbnRzLm1hcCgob2xkUG9pbnQsIGluZGV4KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB0dyA9IHR3ZWVuKG9sZFBvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChkYXRhc2V0LmFuaW1hdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBpbmRleDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBwdCA9IGRhdGFzZXQucG9pbnRzW2ldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIXB0KSBwdCA9IG5ldyBQb2ludChvbGRQb2ludC54LCAwKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHcudG8oeyB4OiBwdC54LCB5OiBwdC55IH0sIGFuaW1hdGlvbk9wdGlvbnMuYW5pbVNwZWVkLCBFYXNpbmcuZWFzZUluT3V0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHc7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgOiBwYXJhbGxlbChcbiAgICAgICAgICAgICAgICAgIC4uLm5ld0RhdGFTZXQubWFwKChzZXJpZXMsIGkpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICBjb25zdCBtYXhMZW5ndGggPSBNYXRoLm1heChzZXJpZXMucG9pbnRzLmxlbmd0aCwgb2xkRGF0YVNldFtpXS5wb2ludHMubGVuZ3RoKTtcbiAgICAgICAgICAgICAgICAgICAgICBjb25zdCBuZXdQb2ludHMgPSBbXTtcbiAgICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgbWF4TGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG5ld1BvaW50ID0gc2VyaWVzLnBvaW50c1tpbmRleF07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG9sZFBvaW50ID0gb2xkRGF0YVNldFtpXS5wb2ludHNbaW5kZXhdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBkcmF3Q2FsbGJhY2sgPSBuZXdQb2ludCAmJiBuZXdQb2ludC5kcmF3Q2FsbGJhY2s7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChvbGRQb2ludCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmV3UG9pbnRzLnB1c2gobmV3IFBvaW50KG9sZFBvaW50LngsIG9sZFBvaW50LnksIGRyYXdDYWxsYmFjaykpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmV3UG9pbnRzLnB1c2gobmV3IFBvaW50KG5ld1BvaW50LngsIDAsIGRyYXdDYWxsYmFjaykpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIG9sZERhdGFTZXRbaV0ucG9pbnRzID0gbmV3UG9pbnRzO1xuXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHBhcmFsbGVsKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5vbGREYXRhU2V0W2ldLnBvaW50cy5tYXAoKG9sZFBvaW50LCBpbmRleCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IG5ld1BvaW50ID0gc2VyaWVzLnBvaW50c1tpbmRleF07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIW5ld1BvaW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmV3UG9pbnQgPSBuZXcgUG9pbnQob2xkUG9pbnQueCwgMCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHdlZW4ob2xkUG9pbnQpLnRvKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsgeDogbmV3UG9pbnQueCwgeTogbmV3UG9pbnQueSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1hdGlvbk9wdGlvbnMuYW5pbVNwZWVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEVhc2luZy5lYXNlSW5PdXQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgICAuLi5uZXdEYXRhU2V0Lm1hcCgoc2VyaWVzLCBpKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHBhcmFsbGVsKFxuICAgICAgICAgICAgICAgICAgICAgICAgICB0d2VlbihvbGREYXRhU2V0W2ldLmNzcykudG8oXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7IHdpZHRoOiBzZXJpZXMuY3NzLndpZHRoIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltYXRpb25PcHRpb25zLmFuaW1TcGVlZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEVhc2luZy5lYXNlSW5PdXQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgLi4ubmV3RGF0YVNldC5tYXAoKHNlcmllcywgaSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgIGlmICghc2VyaWVzLmNzcy5zaGFkb3cpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2VyaWVzLmNzcy5zaGFkb3cgPSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBibHVyOiAwLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZG93Q29sb3I6IFwiIzAwMDAwMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZG93T2Zmc2V0WDogMCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNoYWRvd09mZnNldFk6IDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgY29uc3Qgb2xkU2hhZG93ID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBibHVyOiBvbGREYXRhU2V0W2ldLmNzcy5zaGFkb3cgPyBvbGREYXRhU2V0W2ldLmNzcy5zaGFkb3cuYmx1ciA6IHNlcmllcy5jc3Muc2hhZG93LmJsdXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNoYWRvd0NvbG9yOiBzZXJpZXMuY3NzLnNoYWRvdy5zaGFkb3dDb2xvcixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZG93T2Zmc2V0WDogb2xkRGF0YVNldFtpXS5jc3Muc2hhZG93XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IG9sZERhdGFTZXRbaV0uY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRYXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHNlcmllcy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNoYWRvd09mZnNldFk6IG9sZERhdGFTZXRbaV0uY3NzLnNoYWRvd1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBvbGREYXRhU2V0W2ldLmNzcy5zaGFkb3cuc2hhZG93T2Zmc2V0WVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBzZXJpZXMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRZLFxuICAgICAgICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICAgICAgICBvbGREYXRhU2V0W2ldLmNzcy5zaGFkb3cgPSBvbGRTaGFkb3c7XG5cbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcGFyYWxsZWwoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHR3ZWVuKG9sZFNoYWRvdykudG8oXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYmx1cjogc2VyaWVzLmNzcy5zaGFkb3cuYmx1cixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzaGFkb3dPZmZzZXRYOiBzZXJpZXMuY3NzLnNoYWRvdy5zaGFkb3dPZmZzZXRYLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNoYWRvd09mZnNldFk6IHNlcmllcy5jc3Muc2hhZG93LnNoYWRvd09mZnNldFksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYW5pbWF0aW9uT3B0aW9ucy5hbmltU3BlZWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBFYXNpbmcuZWFzZUluT3V0LFxuICAgICAgICAgICAgICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgKTtcblxuICAgICAgICBuZXdUd2Vlbi5vbihcInRpY2tcIiwgKCkgPT4ge1xuICAgICAgICAgICAgZHJhdyhvbGREYXRhU2V0LCBuZXdPcHRpb25zLCBuZXdDc3MsIGNhbnZhcyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIG5ld1R3ZWVuLnJ1bigpLnRoZW4oKCkgPT4ge1xuICAgICAgICAgICAgZHJhdyhuZXdEYXRhU2V0LCBuZXdPcHRpb25zLCBuZXdDc3MsIGNhbnZhcyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZTx1bmtub3duPigocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9O1xufVxuIl19

        Object.defineProperties(exports, {
            draw: {
                value: draw,
                enumerable: true
            },
            createGraphAnimator: {
                value: createGraphAnimator,
                enumerable: true
            }
        });
    });
    define("@rmlibrary/graph", ["@rmlibrary/graph/src/index.js"], function(d) {
        return d;
    });
    define("@rmlibrary/graph/src/index.js", function(require, exports, module) {
        var graphjs = require("./graph.js")
        var animationjs = require("./animation.js")
        //# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9pbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxjQUFjLFlBQVksQ0FBQztBQUMzQixjQUFjLGdCQUFnQixDQUFDIiwiZmlsZSI6InNyYy9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCAqIGZyb20gXCIuL2dyYXBoLmpzXCI7XG5leHBvcnQgKiBmcm9tIFwiLi9hbmltYXRpb24uanNcIjtcbiJdfQ==

        Object.defineProperties(exports, {

        });

        function exportAll(o) {
            Object.keys(o).forEach(function(k) {
                k !== "default" && k !== "__esModule" && Object.defineProperty(exports, k, {
                    enumerable: true,
                    get: function() {
                        return o[k];
                    }
                })
            })
        }
        exportAll(graphjs);
        exportAll(animationjs);
    });
    defineAmd("@rmlibrary/html-pdf/src/base/util.js", ['require', 'exports', 'module'], function(require, exports, module) {
        // TODO: Polyfill Array.isArray

        function debounce(fn, t, immediate) {
            var timer;
            return function() {
                var thisArg = this,
                    args = arguments;
                var noTimer = !timer;

                clearTimeout(timer);
                timer = setTimeout(function() {
                    timer = null;
                    if (!immediate && typeof fn === "function") {
                        fn.apply(thisArg, args);
                    }
                }, t);

                if (immediate && noTimer && typeof fn === "function") {
                    fn.apply(thisArg, args);
                }
            };
        }

        function _extend(deep, obj, obj2) {
            if (typeof obj !== "object" || typeof obj2 !== "object") {
                return;
            }

            for (var prop in obj2) {
                if (Object.prototype.hasOwnProperty.call(obj2, prop)) {
                    if (deep && typeof obj2[prop] === "object") {
                        if (Array.isArray(obj2[prop])) {
                            obj[prop] = [];
                        } else {
                            obj[prop] = {};
                        }

                        _extend(deep, obj[prop], obj2[prop]);
                    } else {
                        obj[prop] = obj2[prop];
                    }
                }
            }
        }

        function extend(deep, obj) {
            var args = Array.prototype.slice.call(arguments, 0);

            if (typeof deep === "object") {
                obj = deep;
                deep = false;
                args.splice(0, 1);
            } else {
                deep = !!deep;
                args.splice(0, 2);
            }

            if (typeof obj !== "object") {
                throw new Error("Object that you are extending, must be an object");
            }
            for (var i = 0; i < args.length; i++) {
                _extend(deep, obj, args[i]);
            }

            return obj;
        }

        function formatStr(template, vars) {
            return template.replace(/\{(\w+)\}/gi, function(pattern, varName) {
                return (vars && vars[varName]) || "";
            });
        }

        function inherits(A, B) {
            var A_Proto = function() {};
            A_Proto.prototype = B.prototype;
            A.prototype = new A_Proto();
            A.prototype.constructor = A;
        }

        function cloneObj(obj) {
            var ret = {};

            for (var prop in obj) {
                if (Object.prototype.hasOwnProperty.call(obj, prop)) {
                    ret[prop] = obj[prop];
                }
            }

            return ret;
        }

        function isArray(obj) {
            return Object.prototype.toString.call(obj) === "[object Array]";
        }

        function bind(fn, thisObj, args) {
            return function() {
                return fn.apply(thisObj, args || arguments);
            };
        }

        function objectCreate(p) {
            var A = function() {};
            A.prototype = p;
            var ret = new A();
            A.prototype = null;
            return ret;
        }

        function getOption(opts, prop, def) {
            if (typeof opts !== "object" || typeof opts[prop] === "undefined") {
                return def;
            }
            return opts[prop];
        }

        function hasOwnProperty(obj, prop) {
            return Object.prototype.hasOwnProperty.call(obj, prop);
        }

        function defineComputedProp(obj, name, resolveValue) {
            var privateName = "_" + name;
            Object.defineProperty(obj, name, {
                configurable: true,
                enumerable: true,
                get: function() {
                    return resolveValue.call(this, this.__cursor, this[privateName]);
                },
                set: function(v) {
                    this[privateName] = v;
                }
            });
        }

        function definePercentageProp(obj, name, resolvePct) {
            defineComputedProp(obj, name, function(cursor, privateValue) {
                if (privateValue && hasOwnProperty(privateValue, "pct")) {
                    if (!cursor) {
                        throw new Error("Can't calulate percentage for '" + name + "'! Cursor is not defined!");
                    }
                    return resolvePct(cursor, privateValue.pct);
                }
                return privateValue;
            });
        }

        function CalcCache() {
            this.cache = {};
        }
        CalcCache.prototype.hash = function(key) {
            if (typeof key === "undefined" || typeof key === "function") {
                throw new TypeError("cache key cannot be undefined or a function");
            }
            if (typeof key === "object") {
                return JSON.stringify(key);
            } else {
                return key;
            }
        };
        CalcCache.prototype.has = function(key) {
            key = this.hash(key);
            var v = this.cache[key];
            return v !== null && typeof v !== "undefined";
        };
        CalcCache.prototype.get = function(key) {
            return this.cache[this.hash(key)];
        };
        CalcCache.prototype.set = function(key, value) {
            this.cache[this.hash(key)] = value;
        };
        CalcCache.prototype.clear = function() {
            this.cache = {};
        };

        module.exports = {
            getOption: getOption,
            debounce: debounce,
            extend: extend,
            formatStr: formatStr,
            inherits: inherits,
            clone: cloneObj,
            cloneObj: cloneObj,
            isArray: isArray,
            bind: bind,
            objectCreate: objectCreate,
            CalcCache: CalcCache,
            hasOwnProperty: hasOwnProperty,
            definePercentageProp: definePercentageProp
        };

    });
    defineAmd("@rmlibrary/html-pdf/src/base/absolute.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var PDFBlock = require("./block");
        var util = require("./util");

        function PDFAbsolute(options, children) {
            options = options || {};
            this._tmpOptions = options;

            PDFBlock.call(this, options, children);

            // TODO: validate the inputs

            this.top = util.getOption(options, "top", null);
            this.left = util.getOption(options, "left", null);
            this.bottom = util.getOption(options, "bottom", null);
            this.right = util.getOption(options, "right", null);
            this.absolute = true;
        }
        util.inherits(PDFAbsolute, PDFBlock);

        util.definePercentageProp(PDFBlock.prototype, "top", function(cursor, pct) {
            return cursor.height * pct;
        });
        util.definePercentageProp(PDFBlock.prototype, "bottom", function(cursor, pct) {
            return cursor.height * pct;
        });
        util.definePercentageProp(PDFBlock.prototype, "left", function(cursor, pct) {
            return cursor.width * pct;
        });
        util.definePercentageProp(PDFBlock.prototype, "right", function(cursor, pct) {
            return cursor.width * pct;
        });

        PDFAbsolute.prototype.setPositioning = function(cursor) {
            // if (typeof (this.bottom) === 'number') {
            //     if (typeof (this.top) === 'number') this.height = cursor.height - this.top - this.bottom;
            //     else this.top = cursor.height - this.height - this.bottom;
            // }
            // if (typeof (this.right) === 'number') {
            //     if (typeof (this.left) === 'number') this.width = cursor.width - this.left - this.right;
            //     else this.left = cursor.width - this.width - this.right;
            // }
            if (typeof this.top === "number" && typeof this.bottom === "number") {
                this.height = cursor.height - this.top - this.bottom;
            }
            if (typeof this.left === "number" && typeof this.right === "number") {
                this.width = cursor.width - this.left - this.right;
            }
        };

        function hashCursor(cursor) {
            return [cursor.width, cursor.height];
        }

        PDFAbsolute.prototype.calc = function(cursor) {
            this.__cursor = cursor;
            if (this.cache.has(hashCursor(cursor))) {
                return this.cache.get(hashCursor(cursor));
            }

            this.setPositioning(cursor);
            var newCursor = {
                x: cursor.x + (this.left || 0),
                y: cursor.y + (this.top || 0),
                width: cursor.width,
                height: cursor.height,
                doc: cursor.doc
            };

            var ret = PDFBlock.prototype.calc.call(this, newCursor);
            this.cache.set(hashCursor(cursor), ret);
            return ret;
        };
        PDFAbsolute.prototype.draw = function(cursor) {
            var metrics = this.calc(cursor);

            var top = typeof this.top === "number" ? this.top : cursor.height - metrics.height - (this.bottom || 0);
            var left = typeof this.left === "number" ? this.left : cursor.width - metrics.width - (this.right || 0);

            var newCursor = {
                x: cursor.x + left,
                y: cursor.y + top,
                width: cursor.width,
                height: cursor.height,
                doc: cursor.doc
            };

            return PDFBlock.prototype.draw.call(this, newCursor);
        };

        module.exports = PDFAbsolute;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/font-fix-data.js", ['require', 'exports', 'module'], function(require, exports, module) {
        module.exports = [{
                "psName": "Helvetica",
                "font": "helvetica",
                "style": "normal",
                "widths": {
                    "32": 27.8,
                    "33": 27.8,
                    "34": 35.5,
                    "35": 55.6,
                    "36": 55.6,
                    "37": 88.9,
                    "38": 66.7,
                    "39": 19.1,
                    "40": 33.3,
                    "41": 33.3,
                    "42": 38.9,
                    "43": 58.4,
                    "44": 27.8,
                    "45": 33.3,
                    "46": 27.8,
                    "47": 27.8,
                    "48": 55.6,
                    "49": 55.6,
                    "50": 55.6,
                    "51": 55.6,
                    "52": 55.6,
                    "53": 55.6,
                    "54": 55.6,
                    "55": 55.6,
                    "56": 55.6,
                    "57": 55.6,
                    "58": 27.8,
                    "59": 27.8,
                    "60": 58.4,
                    "61": 58.4,
                    "62": 58.4,
                    "63": 55.6,
                    "64": 101.5,
                    "65": 66.7,
                    "66": 66.7,
                    "67": 72.2,
                    "68": 72.2,
                    "69": 66.7,
                    "70": 61.1,
                    "71": 77.8,
                    "72": 72.2,
                    "73": 27.8,
                    "74": 50,
                    "75": 66.7,
                    "76": 55.6,
                    "77": 83.3,
                    "78": 72.2,
                    "79": 77.8,
                    "80": 66.7,
                    "81": 77.8,
                    "82": 72.2,
                    "83": 66.7,
                    "84": 61.1,
                    "85": 72.2,
                    "86": 66.7,
                    "87": 94.4,
                    "88": 66.7,
                    "89": 66.7,
                    "90": 61.1,
                    "91": 27.8,
                    "92": 27.8,
                    "93": 27.8,
                    "94": 46.9,
                    "95": 55.6,
                    "96": 33.3,
                    "97": 55.6,
                    "98": 55.6,
                    "99": 50,
                    "100": 55.6,
                    "101": 55.6,
                    "102": 27.8,
                    "103": 55.6,
                    "104": 55.6,
                    "105": 22.2,
                    "106": 22.2,
                    "107": 50,
                    "108": 22.2,
                    "109": 83.3,
                    "110": 55.6,
                    "111": 55.6,
                    "112": 55.6,
                    "113": 55.6,
                    "114": 33.3,
                    "115": 50,
                    "116": 27.8,
                    "117": 55.6,
                    "118": 50,
                    "119": 72.2,
                    "120": 50,
                    "121": 50,
                    "122": 50,
                    "123": 33.4,
                    "124": 26,
                    "125": 33.4,
                    "126": 58.4,
                    "160": 27.8,
                    "161": 33.3,
                    "162": 55.6,
                    "163": 55.6,
                    "164": 55.6,
                    "165": 55.6,
                    "166": 26,
                    "167": 55.6,
                    "168": 33.3,
                    "169": 73.7,
                    "170": 37,
                    "171": 55.6,
                    "172": 58.4,
                    "174": 73.7,
                    "175": 33.3,
                    "176": 40,
                    "177": 58.4,
                    "178": 33.3,
                    "179": 33.3,
                    "180": 33.3,
                    "181": 55.6,
                    "182": 53.7,
                    "183": 27.8,
                    "184": 33.3,
                    "185": 33.3,
                    "186": 36.5,
                    "187": 55.6,
                    "188": 83.4,
                    "189": 83.4,
                    "190": 83.4,
                    "191": 61.1,
                    "192": 66.7,
                    "193": 66.7,
                    "194": 66.7,
                    "195": 66.7,
                    "196": 66.7,
                    "197": 66.7,
                    "198": 100,
                    "199": 72.2,
                    "200": 66.7,
                    "201": 66.7,
                    "202": 66.7,
                    "203": 66.7,
                    "204": 27.8,
                    "205": 27.8,
                    "206": 27.8,
                    "207": 27.8,
                    "208": 72.2,
                    "209": 72.2,
                    "210": 77.8,
                    "211": 77.8,
                    "212": 77.8,
                    "213": 77.8,
                    "214": 77.8,
                    "215": 58.4,
                    "216": 77.8,
                    "217": 72.2,
                    "218": 72.2,
                    "219": 72.2,
                    "220": 72.2,
                    "221": 66.7,
                    "222": 66.7,
                    "223": 61.1,
                    "224": 55.6,
                    "225": 55.6,
                    "226": 55.6,
                    "227": 55.6,
                    "228": 55.6,
                    "229": 55.6,
                    "230": 88.9,
                    "231": 50,
                    "232": 55.6,
                    "233": 55.6,
                    "234": 55.6,
                    "235": 55.6,
                    "236": 27.8,
                    "237": 27.8,
                    "238": 27.8,
                    "239": 27.8,
                    "240": 55.6,
                    "241": 55.6,
                    "242": 55.6,
                    "243": 55.6,
                    "244": 55.6,
                    "245": 55.6,
                    "246": 55.6,
                    "247": 58.4,
                    "248": 61.1,
                    "249": 55.6,
                    "250": 55.6,
                    "251": 55.6,
                    "252": 55.6,
                    "253": 50,
                    "254": 55.6,
                    "255": 50,
                    "256": 66.7,
                    "257": 55.6,
                    "258": 66.7,
                    "259": 55.6,
                    "260": 66.7,
                    "261": 55.6,
                    "262": 72.2,
                    "263": 50,
                    "268": 72.2,
                    "269": 50,
                    "270": 72.2,
                    "271": 64.3,
                    "272": 72.2,
                    "273": 55.6,
                    "274": 66.7,
                    "275": 55.6,
                    "278": 66.7,
                    "279": 55.6,
                    "280": 66.7,
                    "281": 55.6,
                    "282": 66.7,
                    "283": 55.6,
                    "286": 77.8,
                    "287": 55.6,
                    "290": 77.8,
                    "291": 55.6,
                    "298": 27.8,
                    "299": 27.8,
                    "302": 27.8,
                    "303": 22.2,
                    "304": 27.8,
                    "305": 27.8,
                    "310": 66.7,
                    "311": 50,
                    "313": 55.6,
                    "314": 22.2,
                    "315": 55.6,
                    "316": 22.2,
                    "317": 55.6,
                    "318": 29.9,
                    "321": 55.6,
                    "322": 22.2,
                    "323": 72.2,
                    "324": 55.6,
                    "325": 72.2,
                    "326": 55.6,
                    "327": 72.2,
                    "328": 55.6,
                    "332": 77.8,
                    "333": 55.6,
                    "336": 77.8,
                    "337": 55.6,
                    "338": 100,
                    "339": 94.4,
                    "340": 72.2,
                    "341": 33.3,
                    "342": 72.2,
                    "343": 33.3,
                    "344": 72.2,
                    "345": 33.3,
                    "346": 66.7,
                    "347": 50,
                    "350": 66.7,
                    "351": 50,
                    "352": 66.7,
                    "353": 50,
                    "354": 61.1,
                    "355": 27.8,
                    "356": 61.1,
                    "357": 31.7,
                    "362": 72.2,
                    "363": 55.6,
                    "366": 72.2,
                    "367": 55.6,
                    "368": 72.2,
                    "369": 55.6,
                    "370": 72.2,
                    "371": 55.6,
                    "376": 66.7,
                    "377": 61.1,
                    "378": 50,
                    "379": 61.1,
                    "380": 50,
                    "381": 61.1,
                    "382": 50,
                    "402": 55.6,
                    "536": 66.7,
                    "537": 50,
                    "710": 33.3,
                    "711": 33.3,
                    "728": 33.3,
                    "729": 33.3,
                    "730": 33.3,
                    "731": 33.3,
                    "732": 33.3,
                    "733": 33.3,
                    "8211": 55.6,
                    "8212": 100,
                    "8216": 22.2,
                    "8217": 22.2,
                    "8218": 22.2,
                    "8220": 33.3,
                    "8221": 33.3,
                    "8222": 33.3,
                    "8224": 55.6,
                    "8225": 55.6,
                    "8226": 35,
                    "8230": 100,
                    "8240": 100,
                    "8249": 33.3,
                    "8250": 33.3,
                    "8260": 16.7,
                    "8364": 55.6,
                    "8482": 100,
                    "8706": 47.6,
                    "8710": 61.2,
                    "8721": 60,
                    "8722": 58.4,
                    "8730": 45.3,
                    "8800": 54.9,
                    "8804": 54.9,
                    "8805": 54.9,
                    "9674": 47.1,
                    "63171": 25,
                    "64257": 50,
                    "64258": 50
                }
            },
            {
                "psName": "Helvetica-Bold",
                "font": "helvetica",
                "style": "bold",
                "widths": {
                    "32": 27.8,
                    "33": 33.3,
                    "34": 47.4,
                    "35": 55.6,
                    "36": 55.6,
                    "37": 88.9,
                    "38": 72.2,
                    "39": 23.8,
                    "40": 33.3,
                    "41": 33.3,
                    "42": 38.9,
                    "43": 58.4,
                    "44": 27.8,
                    "45": 33.3,
                    "46": 27.8,
                    "47": 27.8,
                    "48": 55.6,
                    "49": 55.6,
                    "50": 55.6,
                    "51": 55.6,
                    "52": 55.6,
                    "53": 55.6,
                    "54": 55.6,
                    "55": 55.6,
                    "56": 55.6,
                    "57": 55.6,
                    "58": 33.3,
                    "59": 33.3,
                    "60": 58.4,
                    "61": 58.4,
                    "62": 58.4,
                    "63": 61.1,
                    "64": 97.5,
                    "65": 72.2,
                    "66": 72.2,
                    "67": 72.2,
                    "68": 72.2,
                    "69": 66.7,
                    "70": 61.1,
                    "71": 77.8,
                    "72": 72.2,
                    "73": 27.8,
                    "74": 55.6,
                    "75": 72.2,
                    "76": 61.1,
                    "77": 83.3,
                    "78": 72.2,
                    "79": 77.8,
                    "80": 66.7,
                    "81": 77.8,
                    "82": 72.2,
                    "83": 66.7,
                    "84": 61.1,
                    "85": 72.2,
                    "86": 66.7,
                    "87": 94.4,
                    "88": 66.7,
                    "89": 66.7,
                    "90": 61.1,
                    "91": 33.3,
                    "92": 27.8,
                    "93": 33.3,
                    "94": 58.4,
                    "95": 55.6,
                    "96": 33.3,
                    "97": 55.6,
                    "98": 61.1,
                    "99": 55.6,
                    "100": 61.1,
                    "101": 55.6,
                    "102": 33.3,
                    "103": 61.1,
                    "104": 61.1,
                    "105": 27.8,
                    "106": 27.8,
                    "107": 55.6,
                    "108": 27.8,
                    "109": 88.9,
                    "110": 61.1,
                    "111": 61.1,
                    "112": 61.1,
                    "113": 61.1,
                    "114": 38.9,
                    "115": 55.6,
                    "116": 33.3,
                    "117": 61.1,
                    "118": 55.6,
                    "119": 77.8,
                    "120": 55.6,
                    "121": 55.6,
                    "122": 50,
                    "123": 38.9,
                    "124": 28,
                    "125": 38.9,
                    "126": 58.4,
                    "160": 27.8,
                    "161": 33.3,
                    "162": 55.6,
                    "163": 55.6,
                    "164": 55.6,
                    "165": 55.6,
                    "166": 28,
                    "167": 55.6,
                    "168": 33.3,
                    "169": 73.7,
                    "170": 37,
                    "171": 55.6,
                    "172": 58.4,
                    "174": 73.7,
                    "175": 33.3,
                    "176": 40,
                    "177": 58.4,
                    "178": 33.3,
                    "179": 33.3,
                    "180": 33.3,
                    "181": 61.1,
                    "182": 55.6,
                    "183": 27.8,
                    "184": 33.3,
                    "185": 33.3,
                    "186": 36.5,
                    "187": 55.6,
                    "188": 83.4,
                    "189": 83.4,
                    "190": 83.4,
                    "191": 61.1,
                    "192": 72.2,
                    "193": 72.2,
                    "194": 72.2,
                    "195": 72.2,
                    "196": 72.2,
                    "197": 72.2,
                    "198": 100,
                    "199": 72.2,
                    "200": 66.7,
                    "201": 66.7,
                    "202": 66.7,
                    "203": 66.7,
                    "204": 27.8,
                    "205": 27.8,
                    "206": 27.8,
                    "207": 27.8,
                    "208": 72.2,
                    "209": 72.2,
                    "210": 77.8,
                    "211": 77.8,
                    "212": 77.8,
                    "213": 77.8,
                    "214": 77.8,
                    "215": 58.4,
                    "216": 77.8,
                    "217": 72.2,
                    "218": 72.2,
                    "219": 72.2,
                    "220": 72.2,
                    "221": 66.7,
                    "222": 66.7,
                    "223": 61.1,
                    "224": 55.6,
                    "225": 55.6,
                    "226": 55.6,
                    "227": 55.6,
                    "228": 55.6,
                    "229": 55.6,
                    "230": 88.9,
                    "231": 55.6,
                    "232": 55.6,
                    "233": 55.6,
                    "234": 55.6,
                    "235": 55.6,
                    "236": 27.8,
                    "237": 27.8,
                    "238": 27.8,
                    "239": 27.8,
                    "240": 61.1,
                    "241": 61.1,
                    "242": 61.1,
                    "243": 61.1,
                    "244": 61.1,
                    "245": 61.1,
                    "246": 61.1,
                    "247": 58.4,
                    "248": 61.1,
                    "249": 61.1,
                    "250": 61.1,
                    "251": 61.1,
                    "252": 61.1,
                    "253": 55.6,
                    "254": 61.1,
                    "255": 55.6,
                    "256": 72.2,
                    "257": 55.6,
                    "258": 72.2,
                    "259": 55.6,
                    "260": 72.2,
                    "261": 55.6,
                    "262": 72.2,
                    "263": 55.6,
                    "268": 72.2,
                    "269": 55.6,
                    "270": 72.2,
                    "271": 74.3,
                    "272": 72.2,
                    "273": 61.1,
                    "274": 66.7,
                    "275": 55.6,
                    "278": 66.7,
                    "279": 55.6,
                    "280": 66.7,
                    "281": 55.6,
                    "282": 66.7,
                    "283": 55.6,
                    "286": 77.8,
                    "287": 61.1,
                    "290": 77.8,
                    "291": 61.1,
                    "298": 27.8,
                    "299": 27.8,
                    "302": 27.8,
                    "303": 27.8,
                    "304": 27.8,
                    "305": 27.8,
                    "310": 72.2,
                    "311": 55.6,
                    "313": 61.1,
                    "314": 27.8,
                    "315": 61.1,
                    "316": 27.8,
                    "317": 61.1,
                    "318": 40,
                    "321": 61.1,
                    "322": 27.8,
                    "323": 72.2,
                    "324": 61.1,
                    "325": 72.2,
                    "326": 61.1,
                    "327": 72.2,
                    "328": 61.1,
                    "332": 77.8,
                    "333": 61.1,
                    "336": 77.8,
                    "337": 61.1,
                    "338": 100,
                    "339": 94.4,
                    "340": 72.2,
                    "341": 38.9,
                    "342": 72.2,
                    "343": 38.9,
                    "344": 72.2,
                    "345": 38.9,
                    "346": 66.7,
                    "347": 55.6,
                    "350": 66.7,
                    "351": 55.6,
                    "352": 66.7,
                    "353": 55.6,
                    "354": 61.1,
                    "355": 33.3,
                    "356": 61.1,
                    "357": 38.9,
                    "362": 72.2,
                    "363": 61.1,
                    "366": 72.2,
                    "367": 61.1,
                    "368": 72.2,
                    "369": 61.1,
                    "370": 72.2,
                    "371": 61.1,
                    "376": 66.7,
                    "377": 61.1,
                    "378": 50,
                    "379": 61.1,
                    "380": 50,
                    "381": 61.1,
                    "382": 50,
                    "402": 55.6,
                    "536": 66.7,
                    "537": 55.6,
                    "710": 33.3,
                    "711": 33.3,
                    "728": 33.3,
                    "729": 33.3,
                    "730": 33.3,
                    "731": 33.3,
                    "732": 33.3,
                    "733": 33.3,
                    "8211": 55.6,
                    "8212": 100,
                    "8216": 27.8,
                    "8217": 27.8,
                    "8218": 27.8,
                    "8220": 50,
                    "8221": 50,
                    "8222": 50,
                    "8224": 55.6,
                    "8225": 55.6,
                    "8226": 35,
                    "8230": 100,
                    "8240": 100,
                    "8249": 33.3,
                    "8250": 33.3,
                    "8260": 16.7,
                    "8364": 55.6,
                    "8482": 100,
                    "8706": 49.4,
                    "8710": 61.2,
                    "8721": 60,
                    "8722": 58.4,
                    "8730": 54.9,
                    "8800": 54.9,
                    "8804": 54.9,
                    "8805": 54.9,
                    "9674": 49.4,
                    "63171": 25,
                    "64257": 61.1,
                    "64258": 61.1
                }
            },
            {
                "psName": "Helvetica-Oblique",
                "font": "helvetica",
                "style": "italic",
                "widths": {
                    "32": 27.8,
                    "33": 27.8,
                    "34": 35.5,
                    "35": 55.6,
                    "36": 55.6,
                    "37": 88.9,
                    "38": 66.7,
                    "39": 19.1,
                    "40": 33.3,
                    "41": 33.3,
                    "42": 38.9,
                    "43": 58.4,
                    "44": 27.8,
                    "45": 33.3,
                    "46": 27.8,
                    "47": 27.8,
                    "48": 55.6,
                    "49": 55.6,
                    "50": 55.6,
                    "51": 55.6,
                    "52": 55.6,
                    "53": 55.6,
                    "54": 55.6,
                    "55": 55.6,
                    "56": 55.6,
                    "57": 55.6,
                    "58": 27.8,
                    "59": 27.8,
                    "60": 58.4,
                    "61": 58.4,
                    "62": 58.4,
                    "63": 55.6,
                    "64": 101.5,
                    "65": 66.7,
                    "66": 66.7,
                    "67": 72.2,
                    "68": 72.2,
                    "69": 66.7,
                    "70": 61.1,
                    "71": 77.8,
                    "72": 72.2,
                    "73": 27.8,
                    "74": 50,
                    "75": 66.7,
                    "76": 55.6,
                    "77": 83.3,
                    "78": 72.2,
                    "79": 77.8,
                    "80": 66.7,
                    "81": 77.8,
                    "82": 72.2,
                    "83": 66.7,
                    "84": 61.1,
                    "85": 72.2,
                    "86": 66.7,
                    "87": 94.4,
                    "88": 66.7,
                    "89": 66.7,
                    "90": 61.1,
                    "91": 27.8,
                    "92": 27.8,
                    "93": 27.8,
                    "94": 46.9,
                    "95": 55.6,
                    "96": 33.3,
                    "97": 55.6,
                    "98": 55.6,
                    "99": 50,
                    "100": 55.6,
                    "101": 55.6,
                    "102": 27.8,
                    "103": 55.6,
                    "104": 55.6,
                    "105": 22.2,
                    "106": 22.2,
                    "107": 50,
                    "108": 22.2,
                    "109": 83.3,
                    "110": 55.6,
                    "111": 55.6,
                    "112": 55.6,
                    "113": 55.6,
                    "114": 33.3,
                    "115": 50,
                    "116": 27.8,
                    "117": 55.6,
                    "118": 50,
                    "119": 72.2,
                    "120": 50,
                    "121": 50,
                    "122": 50,
                    "123": 33.4,
                    "124": 26,
                    "125": 33.4,
                    "126": 58.4,
                    "160": 27.8,
                    "161": 33.3,
                    "162": 55.6,
                    "163": 55.6,
                    "164": 55.6,
                    "165": 55.6,
                    "166": 26,
                    "167": 55.6,
                    "168": 33.3,
                    "169": 73.7,
                    "170": 37,
                    "171": 55.6,
                    "172": 58.4,
                    "174": 73.7,
                    "175": 33.3,
                    "176": 40,
                    "177": 58.4,
                    "178": 33.3,
                    "179": 33.3,
                    "180": 33.3,
                    "181": 55.6,
                    "182": 53.7,
                    "183": 27.8,
                    "184": 33.3,
                    "185": 33.3,
                    "186": 36.5,
                    "187": 55.6,
                    "188": 83.4,
                    "189": 83.4,
                    "190": 83.4,
                    "191": 61.1,
                    "192": 66.7,
                    "193": 66.7,
                    "194": 66.7,
                    "195": 66.7,
                    "196": 66.7,
                    "197": 66.7,
                    "198": 100,
                    "199": 72.2,
                    "200": 66.7,
                    "201": 66.7,
                    "202": 66.7,
                    "203": 66.7,
                    "204": 27.8,
                    "205": 27.8,
                    "206": 27.8,
                    "207": 27.8,
                    "208": 72.2,
                    "209": 72.2,
                    "210": 77.8,
                    "211": 77.8,
                    "212": 77.8,
                    "213": 77.8,
                    "214": 77.8,
                    "215": 58.4,
                    "216": 77.8,
                    "217": 72.2,
                    "218": 72.2,
                    "219": 72.2,
                    "220": 72.2,
                    "221": 66.7,
                    "222": 66.7,
                    "223": 61.1,
                    "224": 55.6,
                    "225": 55.6,
                    "226": 55.6,
                    "227": 55.6,
                    "228": 55.6,
                    "229": 55.6,
                    "230": 88.9,
                    "231": 50,
                    "232": 55.6,
                    "233": 55.6,
                    "234": 55.6,
                    "235": 55.6,
                    "236": 27.8,
                    "237": 27.8,
                    "238": 27.8,
                    "239": 27.8,
                    "240": 55.6,
                    "241": 55.6,
                    "242": 55.6,
                    "243": 55.6,
                    "244": 55.6,
                    "245": 55.6,
                    "246": 55.6,
                    "247": 58.4,
                    "248": 61.1,
                    "249": 55.6,
                    "250": 55.6,
                    "251": 55.6,
                    "252": 55.6,
                    "253": 50,
                    "254": 55.6,
                    "255": 50,
                    "256": 66.7,
                    "257": 55.6,
                    "258": 66.7,
                    "259": 55.6,
                    "260": 66.7,
                    "261": 55.6,
                    "262": 72.2,
                    "263": 50,
                    "268": 72.2,
                    "269": 50,
                    "270": 72.2,
                    "271": 64.3,
                    "272": 72.2,
                    "273": 55.6,
                    "274": 66.7,
                    "275": 55.6,
                    "278": 66.7,
                    "279": 55.6,
                    "280": 66.7,
                    "281": 55.6,
                    "282": 66.7,
                    "283": 55.6,
                    "286": 77.8,
                    "287": 55.6,
                    "290": 77.8,
                    "291": 55.6,
                    "298": 27.8,
                    "299": 27.8,
                    "302": 27.8,
                    "303": 22.2,
                    "304": 27.8,
                    "305": 27.8,
                    "310": 66.7,
                    "311": 50,
                    "313": 55.6,
                    "314": 22.2,
                    "315": 55.6,
                    "316": 22.2,
                    "317": 55.6,
                    "318": 29.9,
                    "321": 55.6,
                    "322": 22.2,
                    "323": 72.2,
                    "324": 55.6,
                    "325": 72.2,
                    "326": 55.6,
                    "327": 72.2,
                    "328": 55.6,
                    "332": 77.8,
                    "333": 55.6,
                    "336": 77.8,
                    "337": 55.6,
                    "338": 100,
                    "339": 94.4,
                    "340": 72.2,
                    "341": 33.3,
                    "342": 72.2,
                    "343": 33.3,
                    "344": 72.2,
                    "345": 33.3,
                    "346": 66.7,
                    "347": 50,
                    "350": 66.7,
                    "351": 50,
                    "352": 66.7,
                    "353": 50,
                    "354": 61.1,
                    "355": 27.8,
                    "356": 61.1,
                    "357": 31.7,
                    "362": 72.2,
                    "363": 55.6,
                    "366": 72.2,
                    "367": 55.6,
                    "368": 72.2,
                    "369": 55.6,
                    "370": 72.2,
                    "371": 55.6,
                    "376": 66.7,
                    "377": 61.1,
                    "378": 50,
                    "379": 61.1,
                    "380": 50,
                    "381": 61.1,
                    "382": 50,
                    "402": 55.6,
                    "536": 66.7,
                    "537": 50,
                    "710": 33.3,
                    "711": 33.3,
                    "728": 33.3,
                    "729": 33.3,
                    "730": 33.3,
                    "731": 33.3,
                    "732": 33.3,
                    "733": 33.3,
                    "8211": 55.6,
                    "8212": 100,
                    "8216": 22.2,
                    "8217": 22.2,
                    "8218": 22.2,
                    "8220": 33.3,
                    "8221": 33.3,
                    "8222": 33.3,
                    "8224": 55.6,
                    "8225": 55.6,
                    "8226": 35,
                    "8230": 100,
                    "8240": 100,
                    "8249": 33.3,
                    "8250": 33.3,
                    "8260": 16.7,
                    "8364": 55.6,
                    "8482": 100,
                    "8706": 47.6,
                    "8710": 61.2,
                    "8721": 60,
                    "8722": 58.4,
                    "8730": 45.3,
                    "8800": 54.9,
                    "8804": 54.9,
                    "8805": 54.9,
                    "9674": 47.1,
                    "63171": 25,
                    "64257": 50,
                    "64258": 50
                }
            },
            {
                "psName": "Helvetica-BoldOblique",
                "font": "helvetica",
                "style": "bolditalic",
                "widths": {
                    "32": 27.8,
                    "33": 33.3,
                    "34": 47.4,
                    "35": 55.6,
                    "36": 55.6,
                    "37": 88.9,
                    "38": 72.2,
                    "39": 23.8,
                    "40": 33.3,
                    "41": 33.3,
                    "42": 38.9,
                    "43": 58.4,
                    "44": 27.8,
                    "45": 33.3,
                    "46": 27.8,
                    "47": 27.8,
                    "48": 55.6,
                    "49": 55.6,
                    "50": 55.6,
                    "51": 55.6,
                    "52": 55.6,
                    "53": 55.6,
                    "54": 55.6,
                    "55": 55.6,
                    "56": 55.6,
                    "57": 55.6,
                    "58": 33.3,
                    "59": 33.3,
                    "60": 58.4,
                    "61": 58.4,
                    "62": 58.4,
                    "63": 61.1,
                    "64": 97.5,
                    "65": 72.2,
                    "66": 72.2,
                    "67": 72.2,
                    "68": 72.2,
                    "69": 66.7,
                    "70": 61.1,
                    "71": 77.8,
                    "72": 72.2,
                    "73": 27.8,
                    "74": 55.6,
                    "75": 72.2,
                    "76": 61.1,
                    "77": 83.3,
                    "78": 72.2,
                    "79": 77.8,
                    "80": 66.7,
                    "81": 77.8,
                    "82": 72.2,
                    "83": 66.7,
                    "84": 61.1,
                    "85": 72.2,
                    "86": 66.7,
                    "87": 94.4,
                    "88": 66.7,
                    "89": 66.7,
                    "90": 61.1,
                    "91": 33.3,
                    "92": 27.8,
                    "93": 33.3,
                    "94": 58.4,
                    "95": 55.6,
                    "96": 33.3,
                    "97": 55.6,
                    "98": 61.1,
                    "99": 55.6,
                    "100": 61.1,
                    "101": 55.6,
                    "102": 33.3,
                    "103": 61.1,
                    "104": 61.1,
                    "105": 27.8,
                    "106": 27.8,
                    "107": 55.6,
                    "108": 27.8,
                    "109": 88.9,
                    "110": 61.1,
                    "111": 61.1,
                    "112": 61.1,
                    "113": 61.1,
                    "114": 38.9,
                    "115": 55.6,
                    "116": 33.3,
                    "117": 61.1,
                    "118": 55.6,
                    "119": 77.8,
                    "120": 55.6,
                    "121": 55.6,
                    "122": 50,
                    "123": 38.9,
                    "124": 28,
                    "125": 38.9,
                    "126": 58.4,
                    "160": 27.8,
                    "161": 33.3,
                    "162": 55.6,
                    "163": 55.6,
                    "164": 55.6,
                    "165": 55.6,
                    "166": 28,
                    "167": 55.6,
                    "168": 33.3,
                    "169": 73.7,
                    "170": 37,
                    "171": 55.6,
                    "172": 58.4,
                    "174": 73.7,
                    "175": 33.3,
                    "176": 40,
                    "177": 58.4,
                    "178": 33.3,
                    "179": 33.3,
                    "180": 33.3,
                    "181": 61.1,
                    "182": 55.6,
                    "183": 27.8,
                    "184": 33.3,
                    "185": 33.3,
                    "186": 36.5,
                    "187": 55.6,
                    "188": 83.4,
                    "189": 83.4,
                    "190": 83.4,
                    "191": 61.1,
                    "192": 72.2,
                    "193": 72.2,
                    "194": 72.2,
                    "195": 72.2,
                    "196": 72.2,
                    "197": 72.2,
                    "198": 100,
                    "199": 72.2,
                    "200": 66.7,
                    "201": 66.7,
                    "202": 66.7,
                    "203": 66.7,
                    "204": 27.8,
                    "205": 27.8,
                    "206": 27.8,
                    "207": 27.8,
                    "208": 72.2,
                    "209": 72.2,
                    "210": 77.8,
                    "211": 77.8,
                    "212": 77.8,
                    "213": 77.8,
                    "214": 77.8,
                    "215": 58.4,
                    "216": 77.8,
                    "217": 72.2,
                    "218": 72.2,
                    "219": 72.2,
                    "220": 72.2,
                    "221": 66.7,
                    "222": 66.7,
                    "223": 61.1,
                    "224": 55.6,
                    "225": 55.6,
                    "226": 55.6,
                    "227": 55.6,
                    "228": 55.6,
                    "229": 55.6,
                    "230": 88.9,
                    "231": 55.6,
                    "232": 55.6,
                    "233": 55.6,
                    "234": 55.6,
                    "235": 55.6,
                    "236": 27.8,
                    "237": 27.8,
                    "238": 27.8,
                    "239": 27.8,
                    "240": 61.1,
                    "241": 61.1,
                    "242": 61.1,
                    "243": 61.1,
                    "244": 61.1,
                    "245": 61.1,
                    "246": 61.1,
                    "247": 58.4,
                    "248": 61.1,
                    "249": 61.1,
                    "250": 61.1,
                    "251": 61.1,
                    "252": 61.1,
                    "253": 55.6,
                    "254": 61.1,
                    "255": 55.6,
                    "256": 72.2,
                    "257": 55.6,
                    "258": 72.2,
                    "259": 55.6,
                    "260": 72.2,
                    "261": 55.6,
                    "262": 72.2,
                    "263": 55.6,
                    "268": 72.2,
                    "269": 55.6,
                    "270": 72.2,
                    "271": 74.3,
                    "272": 72.2,
                    "273": 61.1,
                    "274": 66.7,
                    "275": 55.6,
                    "278": 66.7,
                    "279": 55.6,
                    "280": 66.7,
                    "281": 55.6,
                    "282": 66.7,
                    "283": 55.6,
                    "286": 77.8,
                    "287": 61.1,
                    "290": 77.8,
                    "291": 61.1,
                    "298": 27.8,
                    "299": 27.8,
                    "302": 27.8,
                    "303": 27.8,
                    "304": 27.8,
                    "305": 27.8,
                    "310": 72.2,
                    "311": 55.6,
                    "313": 61.1,
                    "314": 27.8,
                    "315": 61.1,
                    "316": 27.8,
                    "317": 61.1,
                    "318": 40,
                    "321": 61.1,
                    "322": 27.8,
                    "323": 72.2,
                    "324": 61.1,
                    "325": 72.2,
                    "326": 61.1,
                    "327": 72.2,
                    "328": 61.1,
                    "332": 77.8,
                    "333": 61.1,
                    "336": 77.8,
                    "337": 61.1,
                    "338": 100,
                    "339": 94.4,
                    "340": 72.2,
                    "341": 38.9,
                    "342": 72.2,
                    "343": 38.9,
                    "344": 72.2,
                    "345": 38.9,
                    "346": 66.7,
                    "347": 55.6,
                    "350": 66.7,
                    "351": 55.6,
                    "352": 66.7,
                    "353": 55.6,
                    "354": 61.1,
                    "355": 33.3,
                    "356": 61.1,
                    "357": 38.9,
                    "362": 72.2,
                    "363": 61.1,
                    "366": 72.2,
                    "367": 61.1,
                    "368": 72.2,
                    "369": 61.1,
                    "370": 72.2,
                    "371": 61.1,
                    "376": 66.7,
                    "377": 61.1,
                    "378": 50,
                    "379": 61.1,
                    "380": 50,
                    "381": 61.1,
                    "382": 50,
                    "402": 55.6,
                    "536": 66.7,
                    "537": 55.6,
                    "710": 33.3,
                    "711": 33.3,
                    "728": 33.3,
                    "729": 33.3,
                    "730": 33.3,
                    "731": 33.3,
                    "732": 33.3,
                    "733": 33.3,
                    "8211": 55.6,
                    "8212": 100,
                    "8216": 27.8,
                    "8217": 27.8,
                    "8218": 27.8,
                    "8220": 50,
                    "8221": 50,
                    "8222": 50,
                    "8224": 55.6,
                    "8225": 55.6,
                    "8226": 35,
                    "8230": 100,
                    "8240": 100,
                    "8249": 33.3,
                    "8250": 33.3,
                    "8260": 16.7,
                    "8364": 55.6,
                    "8482": 100,
                    "8706": 49.4,
                    "8710": 61.2,
                    "8721": 60,
                    "8722": 58.4,
                    "8730": 54.9,
                    "8800": 54.9,
                    "8804": 54.9,
                    "8805": 54.9,
                    "9674": 49.4,
                    "63171": 25,
                    "64257": 61.1,
                    "64258": 61.1
                }
            }
        ];
    });
    defineAmd("@rmlibrary/html-pdf/src/base/font-fix.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var data = require("./font-fix-data");

        var encoding = "Unicode",
            dataMap = {};

        data.forEach(function(fontData) {
            dataMap[fontData.font] = dataMap[fontData.font] || {};
            dataMap[fontData.font][fontData.style] = fontData;
        });

        function fixFont(doc, name, style) {
            var fontData;
            try {
                fontData = dataMap[name][style];
            } catch (e) {
                return;
            }
            if (!fontData) {
                return;
            }

            var font = doc.internal.getFont(name, style);

            for (var code in fontData.widths) {
                if (Object.prototype.hasOwnProperty.call(fontData.widths, code)) {
                    font.metadata[encoding].widths[code] = fontData.widths[code];
                }
            }
            font.metadata[encoding].widths[160] = fontData.widths[32];
        }

        function fixAllFonts(doc) {
            var fontList = doc.getFontList(),
                styles;

            function eachFontName(fontName) {
                styles = fontList[fontName];
                styles.forEach(function(style) {
                    fixFont(doc, fontName, style);
                });
            }

            for (var fontName in fontList) {
                if (Object.prototype.hasOwnProperty.call(fontList, fontName) && dataMap[fontName]) {
                    eachFontName(fontName);
                }
            }
        }

        // jsPDF.API.events.push([
        //  'addFont',
        //  function(font) {
        //         var newFontData = data[font.PostScriptName];
        //         if (newFontData) {
        //             for (var code in newFontData) {
        //                 if (newFontData.hasOwnProperty(code)) font.metadata[encoding].widths[code] = newFontData[code];
        //             }
        //         }
        //  }
        // ]);

        module.exports = fixAllFonts;

    });
    defineAmd("@rmlibrary/html-pdf/src/base/index.js", ['require', 'exports', 'module'], function(require, exports, module) {
        /*globals globalThis */
        var jsPDF = require("jspdf");
        var fontFix = require("./font-fix");
        var colorUtil = require("./colors");
        var PDFBlock = require("./block");
        var PDFAbsolute = require("./absolute");
        var PDFHr = require("./hr");
        var PDFText = require("./text");
        var PDFImage = require("./image");
        var PDFCanvas = require("./canvas");
        var PDFColumns = require("./columns");
        var PDFTable = require("./table");
        var PDFTableCell = require("./table-cell");
        var PDFInlineBlock = require("./inline-block");
        var PDFListItem = require("./list-item");
        var PDFSection = require("./section");
        var pageSizes = require("./pageSizes");
        var a11y = require("./a11y");

        var cursorStack = (globalThis.cursorStack = []);

        function patchDraw(C) {
            var p = C.prototype;
            var draw = p.draw;
            p.draw = function(cursor) {
                cursorStack.push({
                    element: this,
                    cursor: cursor
                });
                var r = draw.apply(this, arguments);
                cursorStack.pop();
                return r;
            };
        }

        [
            PDFBlock,
            PDFAbsolute,
            PDFHr,
            PDFText,
            PDFImage,
            PDFCanvas,
            PDFColumns,
            PDFTable,
            PDFTableCell,
            PDFInlineBlock,
            PDFListItem,
            PDFSection
        ].forEach(patchDraw);

        (function(jsPDFAPI) {
            jsPDFAPI.pushState = function() {
                this.internal.write("q");
            };
            jsPDFAPI.popState = function() {
                this.internal.write("Q");
            };
            jsPDFAPI.setFillOpacity = function(v) {
                var stateKey = this.internal.addExtGState({
                    ca: Math.max(0, Math.min(1, v))
                });
                this.internal.write("/" + stateKey + " gs");
            };

            jsPDFAPI.setStrokeOpacity = function(v) {
                var stateKey = this.internal.addExtGState({
                    CA: Math.max(0, Math.min(1, v))
                });
                this.internal.write("/" + stateKey + " gs");
            };
        })(jsPDF.API);

        function PDF(options) {
            options = options || {};
            var orientation = "portrait";
            if (typeof options.orientation === "string" && options.orientation.toLowerCase() === "landscape") {
                orientation = "landscape";
            }
            var format = "letter";
            if (Array.isArray(options.format) || typeof options.format === "string") {
                format = options.format;
            }

            // this.doc = options.doc || new jsPDF(orientation, 'pt', format, true);
            this.doc = options.doc || new jsPDF(orientation, "pt", format);
            fontFix(this.doc);
            this.cursor = {
                x: 0,
                y: 0,
                width: 612,
                height: 792,
                doc: this.doc
            };
        }
        PDF.colors = colorUtil.defaults;

        PDF.addColors = function(newColors) {
            colorUtil.extendColors(newColors);
        };

        PDF.prototype.draw = function(obj) {
            //if (typeof (obj.width) !== 'number' || typeof (obj.height) !== 'number') this.calc(obj);

            //if (typeof (obj) === 'object' && typeof (obj.draw) === 'function') obj.draw.call(this);
            if (typeof obj === "object" && typeof obj.draw === "function") {
                obj.draw(this.cursor);
            }
        };
        // PDF.prototype.calc = function (obj) {
        //     var spec;
        //     if (typeof (obj) === 'object' && typeof (obj.calc) === 'function') spec = obj.calc.call(this);
        //
        //     obj.width = spec.width;
        //     obj.height = spec.height;
        // };

        PDF.block = PDF.prototype.block = function(options, children) {
            return new PDFBlock(options, children);
        };

        PDF.absolute = PDF.prototype.absolute = function(options, children) {
            return new PDFAbsolute(options, children);
        };

        PDF.inlineBlock = PDF.prototype.inlineBlock = function(options, children) {
            return new PDFInlineBlock(options, children);
        };

        PDF.listItem = PDF.prototype.listItem = function(options, children) {
            return new PDFListItem(options, children);
        };

        PDF.text = PDF.prototype.text = function(options, text) {
            return new PDFText(options, text);
        };

        PDF.hr = PDF.prototype.hr = function(color, height) {
            return new PDFHr(color, height);
        };

        PDF.image = PDF.prototype.image = function(options) {
            return new PDFImage(options);
        };

        PDF.canvas = PDF.prototype.canvas = function(width, height, alt, drawFunc) {
            return new PDFCanvas(width, height, alt, drawFunc);
        };

        PDF.columns = PDF.prototype.columns = function(options, children) {
            return new PDFColumns(options, children);
        };

        PDF.table = PDF.prototype.table = function(options, rows) {
            return new PDFTable(options, rows);
        };

        PDF.tableCell = PDF.prototype.tableCell = function(options, children) {
            return new PDFTableCell(options, children);
        };

        PDF.td = PDF.prototype.td = PDF.tableCell;

        PDF.section = PDF.prototype.section = function(options, template, content) {
            return new PDFSection(options, template, content);
        };
        PDF.sectionContent = PDF.prototype.sectionContent = function(options) {
            return new PDFSection.SectionContent(options);
        };

        PDF.pageSizes = pageSizes;

        PDF.a11y = PDF.prototype.a11y = a11y;

        PDF.setDefaultFont = PDF.prototype.setDefaultFont = PDFText.setDefaultFont;

        PDF.saveMethod = function() {
            return "js";
        };

        module.exports = PDF;

    });
    defineAmd("@rmlibrary/html-pdf/src/node-types/page.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var PDF = require("../base/index");

        function PDFPage(children, attributes) {
            attributes = attributes || {};
            this.children = children;

            this.computedStyles = {
                size: 16,
                borderTopWidth: 1,
                borderRightWidth: 1,
                borderBottomWidth: 1,
                borderLeftWidth: 1
            };

            this.size = (attributes.size || "letter").toLowerCase();
            this.orientation = (attributes.orientation || "portrait").toLowerCase();

            this.width = Number(attributes.width);
            this.height = Number(attributes.height);
        }

        PDFPage.prototype.toString = function() {
            var str = "[" + this.constructor.name + " ";
            if (Array.isArray(this.children) && this.children.length) {
                str +=
                    "\n" +
                    this.children
                    .map(function(child) {
                        return child.toString("  ");
                    })
                    .join(",\n") +
                    "\n";
            }
            str += "]";
            return str;
        };

        function resolveStyles(node, styleManager) {
            styleManager.resolveStyles(node);
            if (Array.isArray(node.children)) {
                node.children.forEach(function(child) {
                    resolveStyles(child, styleManager);
                });
            }
        }

        PDFPage.prototype.resolveStyles = function(styleManager) {
            if (Array.isArray(this.children)) {
                this.children.forEach(function(child) {
                    resolveStyles(child, styleManager);
                });
            }
        };

        function computeStyles(node, styleManager) {
            styleManager.computeStyles(node);
            if (Array.isArray(node.children)) {
                node.children.forEach(function(child) {
                    computeStyles(child, styleManager);
                });
            }
        }

        PDFPage.prototype.computeStyles = function(styleManager) {
            styleManager.computeStyles(this);
            if (Array.isArray(this.children)) {
                this.children.forEach(function(child) {
                    computeStyles(child, styleManager);
                });
            }
            styleManager.collapseMargins(this);
        };

        PDFPage.prototype.getPDF = function() {
            if (this.width && this.height) {
                return new PDF({
                    format: [this.width, this.height],
                    orientation: this.width > this.height ? "landscape" : "portrait"
                });
            } else {
                var pageFormat = this.size || "letter";
                var pageOrientation = this.orientation || "portrait";
                return new PDF({
                    format: pageFormat,
                    orientation: pageOrientation
                });
            }
        };
        PDFPage.prototype.addPage = function(pdf) {
            var pageFormat = this.size || "letter";
            var pageOrientation = this.orientation || "portrait";

            if (this.width && this.height) {
                pageFormat = this.width;
                pageOrientation = this.height;
            }

            // return new PDF({format: pageFormat, orientation: pageOrientation});
            pdf.doc.addPage(pageFormat, pageOrientation);
        };

        PDFPage.prototype.getBlock = function(pdf) {
            if (!pdf) {
                pdf = this.getPDF();
            }

            var pageDimensions = PDF.pageSizes[this.size].slice(0);
            if (this.orientation === "landscape" && pageDimensions[0] < pageDimensions[1]) {
                pageDimensions.reverse();
            }
            return pdf.block({
                    width: pageDimensions[0],
                    height: pageDimensions[1]
                },
                this.children.map(function(child) {
                    return child.generate(pdf);
                })
            );
        };

        PDFPage.prototype.generate = function(pdf) {
            if (!pdf) {
                pdf = this.getPDF();
            }

            pdf.draw(this.getBlock(pdf));
            return pdf;
        };

        module.exports = PDFPage;

    });
    defineAmd("@rmlibrary/html-pdf/src/generate.js", ['require', 'exports', 'module'], function(require, exports, module) {
        var util = require("./util");
        var PDFPage = require("./node-types/page");
        var PDFNode = require("./node-types/node");
        var PDFBlockNode = require("./node-types/block");
        var PDFAbsoluteNode = require("./node-types/absolute");
        var PDFColumnsNode = require("./node-types/columns");
        var PDFTableNode = require("./node-types/table");
        var PDFImageNode = require("./node-types/image");
        var PDFCanvasNode = require("./node-types/canvas");
        var PDFInlineBlockNode = require("./node-types/inline-block");
        var PDFListItemNode = require("./node-types/list-item");
        var PDFPageTemplate = require("./node-types/page-template");
        var PDFSection = require("./node-types/section");
        var PDFFieldNode = require("./node-types/field");
        var PDFSVGNode = require("./node-types/svg");

        function getPseudo(node, pseudo, parent, parentStyles) {
            //jshint ignore:line
            var pseudoKey = ":" + pseudo;
            var styles = parentStyles[pseudoKey] || {}; //styleManager.getDeclarations(node, pseudo);
            if (typeof styles.content === "string") {
                var content;
                try {
                    content = JSON.parse(styles.content);
                    if (typeof content !== "string") {
                        return;
                    }
                } catch (e) {
                    return;
                }
                var pseudoNode = resolveNode(node, parent, styles, pseudo);
                var contentNode = new PDFNode({}, null, pseudoNode, content);
                pseudoNode.setChildren([contentNode]);
                return pseudoNode;
            }
        }

        function getAttrMap(node) {
            var attrList = node.attributes;
            var ret = {};
            for (var i = 0; i < attrList.length; i++) {
                ret[attrList[i].name] = attrList[i].value;
            }
            return ret;
        }

        function hasOwnProperty(obj, name) {
            return Object.prototype.hasOwnProperty.call(obj, name);
        }

        function resolveNode(node, parent, styles, pseudo) {
            if (styles.display === "none") {
                return;
            }

            var C = PDFNode;

            if (node.tagName && node.tagName.toLowerCase() === "pdf-page-content") {
                C = PDFPageTemplate.PageContent;
            } else if (node.tagName && node.tagName.toLowerCase() === "pdf-field") {
                C = PDFFieldNode;
            } else if (node.tagName && node.tagName.toLowerCase() === "svg") {
                C = PDFSVGNode;
            } else if (styles.display === "block") {
                C = PDFBlockNode;
            } else if (styles.display === "inline-block") {
                C = PDFInlineBlockNode;
            } else if (styles.display === "table") {
                C = PDFTableNode;
            } else if (styles.display === "list-item") {
                C = PDFListItemNode;
            } else if (styles.display === "table-cell") {
                C = PDFTableNode.Cell;
            } else if (styles.display === "table-row") {
                C = PDFTableNode.Row;
            } else if (
                styles.display === "table-row-group" ||
                styles.display === "table-header-group" ||
                styles.display === "table-footer-group"
            ) {
                C = PDFTableNode.RowGroup;
            }

            if (styles.position === "absolute") {
                C = PDFAbsoluteNode;
            }
            if (node.tagName && node.tagName.toLowerCase() === "pdf-columns") {
                C = PDFColumnsNode;
            }
            if (node.tagName && hasOwnProperty(styles, "-rm-pdf-columns")) {
                C = PDFColumnsNode;
            }
            if (node.tagName && node.tagName.toLowerCase() === "img") {
                C = PDFImageNode;
            }
            if (node.tagName && node.tagName.toLowerCase() === "canvas") {
                C = PDFCanvasNode;
            }

            var pdfNode = new C(node, pseudo, parent, null, styles, getAttrMap(node));
            return pdfNode;
        }

        function parseHelper(node, parent, styleManager) {
            var pdfNode;
            if (node.nodeType === 3) {
                pdfNode = new PDFNode(node, null, parent, node.nodeValue);
            } else if (node.nodeType === 1) {
                var styles = styleManager.getDeclarations(node);
                pdfNode = resolveNode(node, parent, styles);

                if (!pdfNode) {
                    return;
                }

                var beforeNode = getPseudo(node, "before", pdfNode, styles);
                var afterNode = getPseudo(node, "after", pdfNode, styles);
                var children = [];
                if (beforeNode) {
                    children.push(beforeNode);
                }
                Array.prototype.forEach.call(node.childNodes, function(child) {
                    var pdfChild = parseHelper(child, pdfNode, styleManager);
                    if (pdfChild) {
                        children.push(pdfChild);
                    }
                });
                if (afterNode) {
                    children.push(afterNode);
                }
                pdfNode.setChildren(children);
            }
            return pdfNode;
        }

        function parsePage(node, styleManager) {
            if (node.nodeType !== 1) {
                throw new TypeError("Children of <rm-html-pdf> must be a <pdf-page>");
            }
            var tagName = node.tagName.toLowerCase();
            if (tagName !== "pdf-page" && tagName !== "pdf-section" && tagName !== "pdf-page-template") {
                throw new TypeError("Children of <rm-html-pdf> must be a <pdf-page>");
            }

            var child,
                children = [],
                pdfPage;

            if (tagName === "pdf-page") {
                pdfPage = new PDFPage(children, getAttrMap(node));
            } else if (tagName === "pdf-section") {
                pdfPage = new PDFSection(children, getAttrMap(node));
            } else {
                pdfPage = new PDFPageTemplate(children, getAttrMap(node));
            }

            pdfPage.styles = styleManager.getDeclarations(node);

            for (var i = 0; i < node.childNodes.length; i++) {
                child = node.childNodes[i];
                if (child.nodeType !== 1) {
                    continue;
                }
                var pdfChild = parseHelper(child, pdfPage, styleManager);
                if (pdfChild) {
                    children.push(pdfChild);
                }
            }

            pdfPage.resolveStyles(styleManager);
            pdfPage.computeStyles(styleManager);

            return pdfPage;
        }

        function generate(rootNode, styleManager) {
            if (rootNode.nodeType !== 1 || rootNode.tagName.toLowerCase() !== "rm-html-pdf") {
                throw new TypeError("Root Node must be a <rm-html-pdf>");
            }

            // console.time("page parse");
            var child,
                pages = [],
                currentPage;
            for (var i = 0; i < rootNode.childNodes.length; i++) {
                child = rootNode.childNodes[i];
                if (child.nodeType !== 1) {
                    continue;
                }
                currentPage = parsePage(child, styleManager);
                if (!(currentPage instanceof PDFPageTemplate) && currentPage.styles.display !== "none") {
                    pages.push(currentPage);
                }
            }
            // console.timeEnd("page parse");

            // console.log("NODES", PDFNode.getCount());

            var numPages = 0;
            pages.forEach(function(page) {
                if (page instanceof PDFSection) {
                    numPages += page.getNumberOfPages();
                } else {
                    numPages += 1;
                }
            });
            PDFFieldNode.setValue("total-pages", numPages);

            // console.time("page generate");
            var pdf;
            pages.forEach(function(page, i) {
                if (!(page instanceof PDFSection) && i !== 0) {
                    page.addPage(pdf);
                }
                pdf = page.generate(pdf);
            });
            // console.timeEnd("page generate");

            util.logTimes();

            return pdf;
        }

        module.exports = generate;
        window.generate = generate;

    });
    define("@rmlibrary/html-pdf", ["@rmlibrary/html-pdf/src/index.js"], function(d) {
        return d;
    });
    defineAmd("@rmlibrary/html-pdf/src/index.js", ['require', 'exports', 'module'], function(require, exports, module) {
        require("./base/jspdf-a11y");

        var generator = require("./generate");
        var StyleManager = require("./style-manager");
        var getBrowserStyles = require("./browser-styles");
        var PDFNode = require("./node-types/node");
        var PDFFieldNode = require("./node-types/field");

        function generate(root, options) {
            if (!options) {
                options = {};
            }

            // console.info(root, 'root')
            var document = root.ownerDocument;
            var styles = options.styles || getBrowserStyles(document, options.selectorPrefix);
            var styleManager = new StyleManager(styles);
            // console.time("resolveRules");
            styleManager.resolveRules(root);
            // console.timeEnd("resolveRules");

            PDFNode.setCharacterMap(options.characterMap);
            var pdf = generator(root, styleManager);
            return pdf;
        }

        module.exports = {
            generate: generate,
            defineField: PDFFieldNode.define
        };

    });


    return __loader;
}(window.__rmAmd, {
    "jquery": "jQuery",
    "createjs": "createjs",
    "jspdf": "jsPDF"
}))
//# sourceMappingURL=rmlibrary.js.map