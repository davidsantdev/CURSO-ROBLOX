// Tipos do módulo nativo "node:sqlite" (existe no Node 22.5 ou mais novo).
// O @types/node instalado é o 20, que ainda não traz esse módulo, e o projeto
// não instala dependências novas. Os tipos abaixo copiam o formato oficial do
// @types/node 24, só com a parte que existe no Node 24.
// Quando o @types/node for atualizado para 22 ou mais, apague este arquivo.
declare module "node:sqlite" {
  export type SQLInputValue = null | number | bigint | string | ArrayBufferView;
  export type SQLOutputValue = null | number | bigint | string | Uint8Array;

  export interface DatabaseSyncOptions {
    open?: boolean | undefined;
    enableForeignKeyConstraints?: boolean | undefined;
    enableDoubleQuotedStringLiterals?: boolean | undefined;
    readOnly?: boolean | undefined;
    allowExtension?: boolean | undefined;
    timeout?: number | undefined;
    readBigInts?: boolean | undefined;
    returnArrays?: boolean | undefined;
    allowBareNamedParameters?: boolean | undefined;
    allowUnknownNamedParameters?: boolean | undefined;
  }

  export interface FunctionOptions {
    deterministic?: boolean | undefined;
    directOnly?: boolean | undefined;
    useBigIntArguments?: boolean | undefined;
    varargs?: boolean | undefined;
  }

  export interface StatementResultingChanges {
    changes: number | bigint;
    lastInsertRowid: number | bigint;
  }

  export interface StatementColumnMetadata {
    column: string | null;
    database: string | null;
    name: string;
    table: string | null;
    type: string | null;
  }

  export class DatabaseSync {
    constructor(path: string | Buffer | URL, options?: DatabaseSyncOptions);
    readonly isOpen: boolean;
    readonly isTransaction: boolean;
    open(): void;
    close(): void;
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    location(dbName?: string): string | null;
    function(
      name: string,
      options: FunctionOptions,
      func: (...args: SQLOutputValue[]) => SQLInputValue,
    ): void;
    function(name: string, func: (...args: SQLOutputValue[]) => SQLInputValue): void;
    [Symbol.dispose](): void;
  }

  export class StatementSync {
    private constructor();
    readonly sourceSQL: string;
    readonly expandedSQL: string;
    all(...anonymousParameters: SQLInputValue[]): Record<string, SQLOutputValue>[];
    all(
      namedParameters: Record<string, SQLInputValue>,
      ...anonymousParameters: SQLInputValue[]
    ): Record<string, SQLOutputValue>[];
    get(...anonymousParameters: SQLInputValue[]): Record<string, SQLOutputValue> | undefined;
    get(
      namedParameters: Record<string, SQLInputValue>,
      ...anonymousParameters: SQLInputValue[]
    ): Record<string, SQLOutputValue> | undefined;
    iterate(
      ...anonymousParameters: SQLInputValue[]
    ): IterableIterator<Record<string, SQLOutputValue>>;
    iterate(
      namedParameters: Record<string, SQLInputValue>,
      ...anonymousParameters: SQLInputValue[]
    ): IterableIterator<Record<string, SQLOutputValue>>;
    run(...anonymousParameters: SQLInputValue[]): StatementResultingChanges;
    run(
      namedParameters: Record<string, SQLInputValue>,
      ...anonymousParameters: SQLInputValue[]
    ): StatementResultingChanges;
    columns(): StatementColumnMetadata[];
    setAllowBareNamedParameters(enabled: boolean): void;
    setAllowUnknownNamedParameters(enabled: boolean): void;
    setReadBigInts(enabled: boolean): void;
    setReturnArrays(enabled: boolean): void;
  }
}
