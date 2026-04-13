/**
 * Generic Stack Implementation using a dynamic array (no java.util.Stack).
 * Supports push, pop, peek, search, reverse, sort, and expression validation.
 * Author: joblesskid-2510
 */

import java.util.Arrays;

public class StackImplementation<T extends Comparable<T>> {
    private Object[] elements;
    private int top;
    private static final int DEFAULT_CAPACITY = 10;

    public StackImplementation() {
        this.elements = new Object[DEFAULT_CAPACITY];
        this.top = -1;
    }

    public StackImplementation(int initialCapacity) {
        if (initialCapacity <= 0) {
            throw new IllegalArgumentException("Capacity must be positive");
        }
        this.elements = new Object[initialCapacity];
        this.top = -1;
    }

    // Push an element onto the stack
    public void push(T item) {
        if (top == elements.length - 1) {
            resize(elements.length * 2);
        }
        elements[++top] = item;
    }

    // Pop the top element
    @SuppressWarnings("unchecked")
    public T pop() {
        if (isEmpty()) {
            throw new RuntimeException("Stack Underflow: Cannot pop from empty stack");
        }
        T item = (T) elements[top];
        elements[top--] = null; // Avoid memory leak
        // Shrink if needed
        if (top >= 0 && top == elements.length / 4) {
            resize(elements.length / 2);
        }
        return item;
    }

    // Peek at the top element without removing
    @SuppressWarnings("unchecked")
    public T peek() {
        if (isEmpty()) {
            throw new RuntimeException("Stack is empty: Cannot peek");
        }
        return (T) elements[top];
    }

    // Check if stack is empty
    public boolean isEmpty() {
        return top == -1;
    }

    // Get the current size
    public int size() {
        return top + 1;
    }

    // Search for an element (returns 1-based position from top, -1 if not found)
    public int search(T item) {
        for (int i = top; i >= 0; i--) {
            if (elements[i].equals(item)) {
                return top - i + 1;
            }
        }
        return -1;
    }

    // Check if element exists
    public boolean contains(T item) {
        return search(item) != -1;
    }

    // Clear the stack
    public void clear() {
        Arrays.fill(elements, 0, top + 1, null);
        top = -1;
    }

    // Convert to array
    @SuppressWarnings("unchecked")
    public Object[] toArray() {
        Object[] result = new Object[top + 1];
        for (int i = 0; i <= top; i++) {
            result[i] = elements[i];
        }
        return result;
    }

    // Reverse the stack
    public void reverse() {
        int left = 0;
        int right = top;
        while (left < right) {
            Object temp = elements[left];
            elements[left] = elements[right];
            elements[right] = temp;
            left++;
            right--;
        }
    }

    // Get minimum element (linear scan)
    @SuppressWarnings("unchecked")
    public T min() {
        if (isEmpty()) throw new RuntimeException("Stack is empty");
        T minimum = (T) elements[0];
        for (int i = 1; i <= top; i++) {
            T current = (T) elements[i];
            if (current.compareTo(minimum) < 0) {
                minimum = current;
            }
        }
        return minimum;
    }

    // Get maximum element
    @SuppressWarnings("unchecked")
    public T max() {
        if (isEmpty()) throw new RuntimeException("Stack is empty");
        T maximum = (T) elements[0];
        for (int i = 1; i <= top; i++) {
            T current = (T) elements[i];
            if (current.compareTo(maximum) > 0) {
                maximum = current;
            }
        }
        return maximum;
    }

    // Resize the internal array
    private void resize(int newCapacity) {
        Object[] newArray = new Object[newCapacity];
        System.arraycopy(elements, 0, newArray, 0, top + 1);
        elements = newArray;
    }

    // Pretty print
    @Override
    public String toString() {
        if (isEmpty()) return "Stack: [empty]";
        StringBuilder sb = new StringBuilder("Stack (top → bottom): [");
        for (int i = top; i >= 0; i--) {
            sb.append(elements[i]);
            if (i > 0) sb.append(", ");
        }
        sb.append("]");
        return sb.toString();
    }

    // ============================================
    // Static utility: Balanced Parentheses Checker
    // ============================================
    public static boolean isBalanced(String expression) {
        StackImplementation<Character> stack = new StackImplementation<>();
        for (char ch : expression.toCharArray()) {
            if (ch == '(' || ch == '{' || ch == '[') {
                stack.push(ch);
            } else if (ch == ')' || ch == '}' || ch == ']') {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if ((ch == ')' && open != '(') ||
                    (ch == '}' && open != '{') ||
                    (ch == ']' && open != '[')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }

    // ============================================
    // Static utility: Reverse a String using Stack
    // ============================================
    public static String reverseString(String input) {
        StackImplementation<Character> stack = new StackImplementation<>();
        for (char ch : input.toCharArray()) {
            stack.push(ch);
        }
        StringBuilder reversed = new StringBuilder();
        while (!stack.isEmpty()) {
            reversed.append(stack.pop());
        }
        return reversed.toString();
    }

    // ============================================
    // Demo
    // ============================================
    public static void main(String[] args) {
        System.out.println("=== Generic Stack Implementation Demo ===\n");

        // Integer Stack
        StackImplementation<Integer> intStack = new StackImplementation<>();
        System.out.println("Pushing: 10, 20, 30, 40, 50");
        intStack.push(10);
        intStack.push(20);
        intStack.push(30);
        intStack.push(40);
        intStack.push(50);
        System.out.println(intStack);
        System.out.println("Size: " + intStack.size());
        System.out.println("Peek: " + intStack.peek());
        System.out.println("Pop: " + intStack.pop());
        System.out.println("After pop: " + intStack);
        System.out.println("Search for 20 (pos from top): " + intStack.search(20));
        System.out.println("Contains 99? " + intStack.contains(99));
        System.out.println("Min: " + intStack.min());
        System.out.println("Max: " + intStack.max());

        System.out.println("\nReversing stack...");
        intStack.reverse();
        System.out.println(intStack);

        // String Stack
        System.out.println("\n--- String Stack ---");
        StackImplementation<String> strStack = new StackImplementation<>();
        strStack.push("Hello");
        strStack.push("World");
        strStack.push("Java");
        System.out.println(strStack);

        // Balanced Parentheses
        System.out.println("\n--- Balanced Parentheses Checker ---");
        String[] expressions = {
            "{[()]}",
            "((()))",
            "{[(])}",
            "((())",
            "console.log(arr[0].method({key: 'value'}))"
        };
        for (String expr : expressions) {
            System.out.printf("  %-45s → %s%n", expr,
                isBalanced(expr) ? "✅ Balanced" : "❌ Unbalanced");
        }

        // Reverse String
        System.out.println("\n--- Reverse String using Stack ---");
        String original = "Hello, World!";
        System.out.println("  Original: " + original);
        System.out.println("  Reversed: " + reverseString(original));
    }
}
