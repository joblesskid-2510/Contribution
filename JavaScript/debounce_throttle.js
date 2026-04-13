/**
 * Debounce & Throttle Utility Functions
 * Essential performance optimization utilities for JavaScript applications.
 * Author: joblesskid-2510
 */

/**
 * Debounce - Delays invoking the function until after `delay` ms have elapsed
 * since the last invocation. Useful for search inputs, window resize, etc.
 *
 * @param {Function} fn - The function to debounce
 * @param {number} delay - Delay in milliseconds
 * @param {boolean} immediate - If true, trigger on the leading edge instead of trailing
 * @returns {Function} - The debounced function
 */
function debounce(fn, delay = 300, immediate = false) {
  let timer = null;

  const debounced = function (...args) {
    const callNow = immediate && !timer;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null;
      if (!immediate) {
        fn.apply(this, args);
      }
    }, delay);

    if (callNow) {
      fn.apply(this, args);
    }
  };

  // Allow manual cancellation
  debounced.cancel = function () {
    clearTimeout(timer);
    timer = null;
  };

  return debounced;
}

/**
 * Throttle - Ensures the function is called at most once every `limit` ms.
 * Useful for scroll handlers, mousemove events, etc.
 *
 * @param {Function} fn - The function to throttle
 * @param {number} limit - Minimum time between calls in milliseconds
 * @param {Object} options - { leading: true, trailing: true }
 * @returns {Function} - The throttled function
 */
function throttle(fn, limit = 300, options = {}) {
  const { leading = true, trailing = true } = options;
  let timer = null;
  let lastArgs = null;
  let lastCallTime = 0;

  const throttled = function (...args) {
    const now = Date.now();
    const elapsed = now - lastCallTime;

    if (!lastCallTime && !leading) {
      lastCallTime = now;
    }

    if (elapsed >= limit) {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      lastCallTime = now;
      fn.apply(this, args);
    } else if (trailing) {
      lastArgs = args;
      if (!timer) {
        timer = setTimeout(() => {
          lastCallTime = leading ? Date.now() : 0;
          timer = null;
          if (lastArgs) {
            fn.apply(this, lastArgs);
            lastArgs = null;
          }
        }, limit - elapsed);
      }
    }
  };

  throttled.cancel = function () {
    clearTimeout(timer);
    timer = null;
    lastArgs = null;
    lastCallTime = 0;
  };

  return throttled;
}

/**
 * Rate Limiter - A more advanced version that queues calls
 * and processes them at a fixed rate.
 *
 * @param {Function} fn - The function to rate limit
 * @param {number} maxCalls - Maximum calls per interval
 * @param {number} interval - Time window in milliseconds
 * @returns {Function} - The rate-limited function
 */
function rateLimiter(fn, maxCalls = 5, interval = 1000) {
  const queue = [];
  let callCount = 0;
  let timer = null;

  function resetCounter() {
    callCount = 0;
    processQueue();
  }

  function processQueue() {
    while (queue.length > 0 && callCount < maxCalls) {
      const { context, args } = queue.shift();
      callCount++;
      fn.apply(context, args);
    }

    if (queue.length > 0 && !timer) {
      timer = setTimeout(() => {
        timer = null;
        resetCounter();
      }, interval);
    }
  }

  return function (...args) {
    if (callCount < maxCalls) {
      callCount++;
      fn.apply(this, args);

      if (!timer) {
        timer = setTimeout(() => {
          timer = null;
          resetCounter();
        }, interval);
      }
    } else {
      queue.push({ context: this, args });
    }
  };
}

/**
 * Memoize - Caches the result of expensive function calls.
 *
 * @param {Function} fn - The function to memoize
 * @param {Function} keyResolver - Custom key resolver (optional)
 * @returns {Function} - The memoized function
 */
function memoize(fn, keyResolver) {
  const cache = new Map();

  const memoized = function (...args) {
    const key = keyResolver ? keyResolver(...args) : JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };

  memoized.cache = cache;

  memoized.clear = function () {
    cache.clear();
  };

  return memoized;
}

// --- Demo ---
console.log("=== Debounce & Throttle Utilities ===\n");

// Debounce demo
const debouncedLog = debounce((msg) => {
  console.log(`[Debounced] ${msg} at ${new Date().toISOString()}`);
}, 500);

console.log("Calling debounced function 5 times rapidly...");
for (let i = 1; i <= 5; i++) {
  debouncedLog(`Call ${i}`);
}
console.log("(Only the last call will execute after 500ms)\n");

// Throttle demo
let throttleCount = 0;
const throttledFn = throttle(() => {
  throttleCount++;
  console.log(`[Throttled] Execution #${throttleCount} at ${new Date().toISOString()}`);
}, 200);

console.log("Calling throttled function...");
throttledFn();
console.log("(First call executes immediately)\n");

// Memoize demo
const expensiveCalc = memoize((n) => {
  console.log(`  [Computing fibonacci(${n})...]`);
  if (n <= 1) return n;
  return expensiveCalc(n - 1) + expensiveCalc(n - 2);
});

console.log("Memoized Fibonacci:");
console.log(`  fibonacci(10) = ${expensiveCalc(10)}`);
console.log(`  fibonacci(10) again = ${expensiveCalc(10)} (cached, no recomputation)\n`);
console.log(`  Cache size: ${expensiveCalc.cache.size} entries`);

// Export for Node.js / module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = { debounce, throttle, rateLimiter, memoize };
}
