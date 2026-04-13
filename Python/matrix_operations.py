"""
Matrix Operations Utility
A collection of useful matrix operations implemented from scratch in Python.
Author: joblesskid-2510
"""


def create_matrix(rows, cols, fill=0):
    """Create a matrix with given dimensions filled with a default value."""
    return [[fill for _ in range(cols)] for _ in range(rows)]


def print_matrix(matrix):
    """Pretty print a matrix."""
    for row in matrix:
        print(" | ".join(f"{val:8.2f}" if isinstance(val, float) else f"{val:>8}" for val in row))
    print()


def transpose(matrix):
    """Return the transpose of a matrix."""
    rows = len(matrix)
    cols = len(matrix[0])
    return [[matrix[i][j] for i in range(rows)] for j in range(cols)]


def add_matrices(a, b):
    """Add two matrices element-wise."""
    if len(a) != len(b) or len(a[0]) != len(b[0]):
        raise ValueError("Matrices must have the same dimensions for addition.")
    return [[a[i][j] + b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def subtract_matrices(a, b):
    """Subtract matrix b from matrix a element-wise."""
    if len(a) != len(b) or len(a[0]) != len(b[0]):
        raise ValueError("Matrices must have the same dimensions for subtraction.")
    return [[a[i][j] - b[i][j] for j in range(len(a[0]))] for i in range(len(a))]


def multiply_matrices(a, b):
    """Multiply two matrices using the standard algorithm."""
    if len(a[0]) != len(b):
        raise ValueError("Number of columns in A must equal number of rows in B.")
    result = create_matrix(len(a), len(b[0]))
    for i in range(len(a)):
        for j in range(len(b[0])):
            for k in range(len(b)):
                result[i][j] += a[i][k] * b[k][j]
    return result


def scalar_multiply(matrix, scalar):
    """Multiply every element of a matrix by a scalar."""
    return [[matrix[i][j] * scalar for j in range(len(matrix[0]))] for i in range(len(matrix))]


def identity_matrix(n):
    """Create an n x n identity matrix."""
    mat = create_matrix(n, n)
    for i in range(n):
        mat[i][i] = 1
    return mat


def determinant(matrix):
    """Calculate the determinant of a square matrix using cofactor expansion."""
    n = len(matrix)
    if n != len(matrix[0]):
        raise ValueError("Matrix must be square to compute determinant.")
    if n == 1:
        return matrix[0][0]
    if n == 2:
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]

    det = 0
    for j in range(n):
        minor = [row[:j] + row[j + 1:] for row in matrix[1:]]
        cofactor = ((-1) ** j) * matrix[0][j] * determinant(minor)
        det += cofactor
    return det


def is_symmetric(matrix):
    """Check if a matrix is symmetric (equal to its transpose)."""
    n = len(matrix)
    if n != len(matrix[0]):
        return False
    for i in range(n):
        for j in range(n):
            if matrix[i][j] != matrix[j][i]:
                return False
    return True


def trace(matrix):
    """Return the trace (sum of diagonal elements) of a square matrix."""
    n = len(matrix)
    if n != len(matrix[0]):
        raise ValueError("Matrix must be square to compute trace.")
    return sum(matrix[i][i] for i in range(n))


def flatten(matrix):
    """Flatten a 2D matrix into a 1D list."""
    return [elem for row in matrix for elem in row]


def dot_product(vec_a, vec_b):
    """Compute the dot product of two vectors (1D lists)."""
    if len(vec_a) != len(vec_b):
        raise ValueError("Vectors must have the same length.")
    return sum(a * b for a, b in zip(vec_a, vec_b))


# --- Demo ---
if __name__ == "__main__":
    print("=== Matrix Operations Demo ===\n")

    A = [[1, 2, 3],
         [4, 5, 6],
         [7, 8, 9]]

    B = [[9, 8, 7],
         [6, 5, 4],
         [3, 2, 1]]

    print("Matrix A:")
    print_matrix(A)

    print("Matrix B:")
    print_matrix(B)

    print("A + B:")
    print_matrix(add_matrices(A, B))

    print("A - B:")
    print_matrix(subtract_matrices(A, B))

    print("A × B:")
    print_matrix(multiply_matrices(A, B))

    print("Transpose of A:")
    print_matrix(transpose(A))

    print(f"Determinant of A: {determinant(A)}")
    print(f"Trace of A: {trace(A)}")
    print(f"Is A symmetric? {is_symmetric(A)}")

    sym = [[1, 2, 3],
           [2, 5, 6],
           [3, 6, 9]]
    print(f"Is [[1,2,3],[2,5,6],[3,6,9]] symmetric? {is_symmetric(sym)}")

    print(f"\n3x3 Identity Matrix:")
    print_matrix(identity_matrix(3))

    print(f"Scalar multiply A by 2:")
    print_matrix(scalar_multiply(A, 2))

    print(f"Dot product of [1,2,3] and [4,5,6]: {dot_product([1, 2, 3], [4, 5, 6])}")
