import { describe, expect, it } from 'vitest';
import { COLUMNS, ROWS, SHAPES, createBoard, createPiece, rotate } from '../src/game';
import type { PieceType } from '../src/game';

describe('createBoard', () => {
  it('creates an empty board with the right size', () => {
    const board = createBoard();
    expect(board).toHaveLength(ROWS);
    expect(board.every((row) => row.length === COLUMNS)).toBe(true);
    expect(board.every((row) => row.every((cell) => cell === null))).toBe(true);
  });
});

describe('SHAPES', () => {
  it('has four cells per piece', () => {
    for (const type of Object.keys(SHAPES) as PieceType[]) {
      expect(SHAPES[type].flat().filter(Boolean)).toHaveLength(4);
    }
  });
});

describe('createPiece', () => {
  it('centers the piece at the top', () => {
    const piece = createPiece('O');
    expect(piece.x).toBe(4);
    expect(piece.y).toBe(0);
  });

  it('copies the shape matrix', () => {
    const piece = createPiece('T');
    piece.matrix[0][0] = 1;
    expect(SHAPES.T[0][0]).toBe(0);
  });
});

describe('rotate', () => {
  it('rotates a piece clockwise', () => {
    expect(rotate([[1, 1, 1, 1]])).toEqual([[1], [1], [1], [1]]);
  });

  it('returns to the start after four rotations', () => {
    expect(rotate(rotate(rotate(rotate(SHAPES.L))))).toEqual(SHAPES.L);
  });

  it('keeps the O piece unchanged', () => {
    expect(rotate(SHAPES.O)).toEqual(SHAPES.O);
  });
});
