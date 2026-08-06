
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model Device
 * 
 */
export type Device = $Result.DefaultSelection<Prisma.$DevicePayload>
/**
 * Model SystemLog
 * 
 */
export type SystemLog = $Result.DefaultSelection<Prisma.$SystemLogPayload>
/**
 * Model ProcessingLog
 * 
 */
export type ProcessingLog = $Result.DefaultSelection<Prisma.$ProcessingLogPayload>
/**
 * Model Crate
 * 
 */
export type Crate = $Result.DefaultSelection<Prisma.$CratePayload>
/**
 * Model ConveyorStation
 * 
 */
export type ConveyorStation = $Result.DefaultSelection<Prisma.$ConveyorStationPayload>
/**
 * Model WeightClass
 * 
 */
export type WeightClass = $Result.DefaultSelection<Prisma.$WeightClassPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Orders
 * const orders = await prisma.order.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Orders
   * const orders = await prisma.order.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.device`: Exposes CRUD operations for the **Device** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Devices
    * const devices = await prisma.device.findMany()
    * ```
    */
  get device(): Prisma.DeviceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.systemLog`: Exposes CRUD operations for the **SystemLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemLogs
    * const systemLogs = await prisma.systemLog.findMany()
    * ```
    */
  get systemLog(): Prisma.SystemLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.processingLog`: Exposes CRUD operations for the **ProcessingLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProcessingLogs
    * const processingLogs = await prisma.processingLog.findMany()
    * ```
    */
  get processingLog(): Prisma.ProcessingLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.crate`: Exposes CRUD operations for the **Crate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Crates
    * const crates = await prisma.crate.findMany()
    * ```
    */
  get crate(): Prisma.CrateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.conveyorStation`: Exposes CRUD operations for the **ConveyorStation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConveyorStations
    * const conveyorStations = await prisma.conveyorStation.findMany()
    * ```
    */
  get conveyorStation(): Prisma.ConveyorStationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.weightClass`: Exposes CRUD operations for the **WeightClass** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WeightClasses
    * const weightClasses = await prisma.weightClass.findMany()
    * ```
    */
  get weightClass(): Prisma.WeightClassDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Order: 'Order',
    Device: 'Device',
    SystemLog: 'SystemLog',
    ProcessingLog: 'ProcessingLog',
    Crate: 'Crate',
    ConveyorStation: 'ConveyorStation',
    WeightClass: 'WeightClass'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "order" | "device" | "systemLog" | "processingLog" | "crate" | "conveyorStation" | "weightClass"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      Device: {
        payload: Prisma.$DevicePayload<ExtArgs>
        fields: Prisma.DeviceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DeviceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DeviceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          findFirst: {
            args: Prisma.DeviceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DeviceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          findMany: {
            args: Prisma.DeviceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>[]
          }
          create: {
            args: Prisma.DeviceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          createMany: {
            args: Prisma.DeviceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DeviceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>[]
          }
          delete: {
            args: Prisma.DeviceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          update: {
            args: Prisma.DeviceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          deleteMany: {
            args: Prisma.DeviceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DeviceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DeviceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>[]
          }
          upsert: {
            args: Prisma.DeviceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DevicePayload>
          }
          aggregate: {
            args: Prisma.DeviceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDevice>
          }
          groupBy: {
            args: Prisma.DeviceGroupByArgs<ExtArgs>
            result: $Utils.Optional<DeviceGroupByOutputType>[]
          }
          count: {
            args: Prisma.DeviceCountArgs<ExtArgs>
            result: $Utils.Optional<DeviceCountAggregateOutputType> | number
          }
        }
      }
      SystemLog: {
        payload: Prisma.$SystemLogPayload<ExtArgs>
        fields: Prisma.SystemLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          findFirst: {
            args: Prisma.SystemLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          findMany: {
            args: Prisma.SystemLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>[]
          }
          create: {
            args: Prisma.SystemLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          createMany: {
            args: Prisma.SystemLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>[]
          }
          delete: {
            args: Prisma.SystemLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          update: {
            args: Prisma.SystemLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          deleteMany: {
            args: Prisma.SystemLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SystemLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>[]
          }
          upsert: {
            args: Prisma.SystemLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemLogPayload>
          }
          aggregate: {
            args: Prisma.SystemLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemLog>
          }
          groupBy: {
            args: Prisma.SystemLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemLogCountArgs<ExtArgs>
            result: $Utils.Optional<SystemLogCountAggregateOutputType> | number
          }
        }
      }
      ProcessingLog: {
        payload: Prisma.$ProcessingLogPayload<ExtArgs>
        fields: Prisma.ProcessingLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProcessingLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProcessingLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          findFirst: {
            args: Prisma.ProcessingLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProcessingLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          findMany: {
            args: Prisma.ProcessingLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>[]
          }
          create: {
            args: Prisma.ProcessingLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          createMany: {
            args: Prisma.ProcessingLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProcessingLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>[]
          }
          delete: {
            args: Prisma.ProcessingLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          update: {
            args: Prisma.ProcessingLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          deleteMany: {
            args: Prisma.ProcessingLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProcessingLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProcessingLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>[]
          }
          upsert: {
            args: Prisma.ProcessingLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessingLogPayload>
          }
          aggregate: {
            args: Prisma.ProcessingLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProcessingLog>
          }
          groupBy: {
            args: Prisma.ProcessingLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProcessingLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProcessingLogCountArgs<ExtArgs>
            result: $Utils.Optional<ProcessingLogCountAggregateOutputType> | number
          }
        }
      }
      Crate: {
        payload: Prisma.$CratePayload<ExtArgs>
        fields: Prisma.CrateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CrateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CrateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          findFirst: {
            args: Prisma.CrateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CrateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          findMany: {
            args: Prisma.CrateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>[]
          }
          create: {
            args: Prisma.CrateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          createMany: {
            args: Prisma.CrateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CrateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>[]
          }
          delete: {
            args: Prisma.CrateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          update: {
            args: Prisma.CrateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          deleteMany: {
            args: Prisma.CrateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CrateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CrateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>[]
          }
          upsert: {
            args: Prisma.CrateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CratePayload>
          }
          aggregate: {
            args: Prisma.CrateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCrate>
          }
          groupBy: {
            args: Prisma.CrateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CrateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CrateCountArgs<ExtArgs>
            result: $Utils.Optional<CrateCountAggregateOutputType> | number
          }
        }
      }
      ConveyorStation: {
        payload: Prisma.$ConveyorStationPayload<ExtArgs>
        fields: Prisma.ConveyorStationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConveyorStationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConveyorStationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          findFirst: {
            args: Prisma.ConveyorStationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConveyorStationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          findMany: {
            args: Prisma.ConveyorStationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>[]
          }
          create: {
            args: Prisma.ConveyorStationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          createMany: {
            args: Prisma.ConveyorStationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConveyorStationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>[]
          }
          delete: {
            args: Prisma.ConveyorStationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          update: {
            args: Prisma.ConveyorStationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          deleteMany: {
            args: Prisma.ConveyorStationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConveyorStationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConveyorStationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>[]
          }
          upsert: {
            args: Prisma.ConveyorStationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConveyorStationPayload>
          }
          aggregate: {
            args: Prisma.ConveyorStationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConveyorStation>
          }
          groupBy: {
            args: Prisma.ConveyorStationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConveyorStationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConveyorStationCountArgs<ExtArgs>
            result: $Utils.Optional<ConveyorStationCountAggregateOutputType> | number
          }
        }
      }
      WeightClass: {
        payload: Prisma.$WeightClassPayload<ExtArgs>
        fields: Prisma.WeightClassFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WeightClassFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WeightClassFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          findFirst: {
            args: Prisma.WeightClassFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WeightClassFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          findMany: {
            args: Prisma.WeightClassFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>[]
          }
          create: {
            args: Prisma.WeightClassCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          createMany: {
            args: Prisma.WeightClassCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WeightClassCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>[]
          }
          delete: {
            args: Prisma.WeightClassDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          update: {
            args: Prisma.WeightClassUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          deleteMany: {
            args: Prisma.WeightClassDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WeightClassUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WeightClassUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>[]
          }
          upsert: {
            args: Prisma.WeightClassUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeightClassPayload>
          }
          aggregate: {
            args: Prisma.WeightClassAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWeightClass>
          }
          groupBy: {
            args: Prisma.WeightClassGroupByArgs<ExtArgs>
            result: $Utils.Optional<WeightClassGroupByOutputType>[]
          }
          count: {
            args: Prisma.WeightClassCountArgs<ExtArgs>
            result: $Utils.Optional<WeightClassCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    order?: OrderOmit
    device?: DeviceOmit
    systemLog?: SystemLogOmit
    processingLog?: ProcessingLogOmit
    crate?: CrateOmit
    conveyorStation?: ConveyorStationOmit
    weightClass?: WeightClassOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type OrderCountOutputType
   */

  export type OrderCountOutputType = {
    crates: number
  }

  export type OrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    crates?: boolean | OrderCountOutputTypeCountCratesArgs
  }

  // Custom InputTypes
  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderCountOutputType
     */
    select?: OrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountCratesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrateWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    qtyProcessed: number | null
    qtyTarget: number | null
  }

  export type OrderSumAggregateOutputType = {
    qtyProcessed: number | null
    qtyTarget: number | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    company: string | null
    classKey: string | null
    qtyProcessed: number | null
    qtyTarget: number | null
    dueLabel: string | null
    status: string | null
    urgent: boolean | null
    title: string | null
    startedLabel: string | null
    createdAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    company: string | null
    classKey: string | null
    qtyProcessed: number | null
    qtyTarget: number | null
    dueLabel: string | null
    status: string | null
    urgent: boolean | null
    title: string | null
    startedLabel: string | null
    createdAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    company: number
    classKey: number
    qtyProcessed: number
    qtyTarget: number
    dueLabel: number
    status: number
    urgent: number
    title: number
    startedLabel: number
    createdAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    qtyProcessed?: true
    qtyTarget?: true
  }

  export type OrderSumAggregateInputType = {
    qtyProcessed?: true
    qtyTarget?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    company?: true
    classKey?: true
    qtyProcessed?: true
    qtyTarget?: true
    dueLabel?: true
    status?: true
    urgent?: true
    title?: true
    startedLabel?: true
    createdAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    company?: true
    classKey?: true
    qtyProcessed?: true
    qtyTarget?: true
    dueLabel?: true
    status?: true
    urgent?: true
    title?: true
    startedLabel?: true
    createdAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    company?: true
    classKey?: true
    qtyProcessed?: true
    qtyTarget?: true
    dueLabel?: true
    status?: true
    urgent?: true
    title?: true
    startedLabel?: true
    createdAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    company: string
    classKey: string
    qtyProcessed: number
    qtyTarget: number
    dueLabel: string
    status: string
    urgent: boolean
    title: string | null
    startedLabel: string | null
    createdAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    company?: boolean
    classKey?: boolean
    qtyProcessed?: boolean
    qtyTarget?: boolean
    dueLabel?: boolean
    status?: boolean
    urgent?: boolean
    title?: boolean
    startedLabel?: boolean
    createdAt?: boolean
    crates?: boolean | Order$cratesArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    company?: boolean
    classKey?: boolean
    qtyProcessed?: boolean
    qtyTarget?: boolean
    dueLabel?: boolean
    status?: boolean
    urgent?: boolean
    title?: boolean
    startedLabel?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    company?: boolean
    classKey?: boolean
    qtyProcessed?: boolean
    qtyTarget?: boolean
    dueLabel?: boolean
    status?: boolean
    urgent?: boolean
    title?: boolean
    startedLabel?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    company?: boolean
    classKey?: boolean
    qtyProcessed?: boolean
    qtyTarget?: boolean
    dueLabel?: boolean
    status?: boolean
    urgent?: boolean
    title?: boolean
    startedLabel?: boolean
    createdAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "company" | "classKey" | "qtyProcessed" | "qtyTarget" | "dueLabel" | "status" | "urgent" | "title" | "startedLabel" | "createdAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    crates?: boolean | Order$cratesArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      crates: Prisma.$CratePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      company: string
      classKey: string
      qtyProcessed: number
      qtyTarget: number
      dueLabel: string
      status: string
      urgent: boolean
      title: string | null
      startedLabel: string | null
      createdAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    crates<T extends Order$cratesArgs<ExtArgs> = {}>(args?: Subset<T, Order$cratesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly company: FieldRef<"Order", 'String'>
    readonly classKey: FieldRef<"Order", 'String'>
    readonly qtyProcessed: FieldRef<"Order", 'Int'>
    readonly qtyTarget: FieldRef<"Order", 'Int'>
    readonly dueLabel: FieldRef<"Order", 'String'>
    readonly status: FieldRef<"Order", 'String'>
    readonly urgent: FieldRef<"Order", 'Boolean'>
    readonly title: FieldRef<"Order", 'String'>
    readonly startedLabel: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.crates
   */
  export type Order$cratesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    where?: CrateWhereInput
    orderBy?: CrateOrderByWithRelationInput | CrateOrderByWithRelationInput[]
    cursor?: CrateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CrateScalarFieldEnum | CrateScalarFieldEnum[]
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
  }


  /**
   * Model Device
   */

  export type AggregateDevice = {
    _count: DeviceCountAggregateOutputType | null
    _avg: DeviceAvgAggregateOutputType | null
    _sum: DeviceSumAggregateOutputType | null
    _min: DeviceMinAggregateOutputType | null
    _max: DeviceMaxAggregateOutputType | null
  }

  export type DeviceAvgAggregateOutputType = {
    grams: number | null
  }

  export type DeviceSumAggregateOutputType = {
    grams: number | null
  }

  export type DeviceMinAggregateOutputType = {
    id: string | null
    classKey: string | null
    grams: number | null
    timestamp: string | null
  }

  export type DeviceMaxAggregateOutputType = {
    id: string | null
    classKey: string | null
    grams: number | null
    timestamp: string | null
  }

  export type DeviceCountAggregateOutputType = {
    id: number
    classKey: number
    grams: number
    timestamp: number
    _all: number
  }


  export type DeviceAvgAggregateInputType = {
    grams?: true
  }

  export type DeviceSumAggregateInputType = {
    grams?: true
  }

  export type DeviceMinAggregateInputType = {
    id?: true
    classKey?: true
    grams?: true
    timestamp?: true
  }

  export type DeviceMaxAggregateInputType = {
    id?: true
    classKey?: true
    grams?: true
    timestamp?: true
  }

  export type DeviceCountAggregateInputType = {
    id?: true
    classKey?: true
    grams?: true
    timestamp?: true
    _all?: true
  }

  export type DeviceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Device to aggregate.
     */
    where?: DeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Devices to fetch.
     */
    orderBy?: DeviceOrderByWithRelationInput | DeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Devices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Devices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Devices
    **/
    _count?: true | DeviceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DeviceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DeviceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DeviceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DeviceMaxAggregateInputType
  }

  export type GetDeviceAggregateType<T extends DeviceAggregateArgs> = {
        [P in keyof T & keyof AggregateDevice]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDevice[P]>
      : GetScalarType<T[P], AggregateDevice[P]>
  }




  export type DeviceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeviceWhereInput
    orderBy?: DeviceOrderByWithAggregationInput | DeviceOrderByWithAggregationInput[]
    by: DeviceScalarFieldEnum[] | DeviceScalarFieldEnum
    having?: DeviceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DeviceCountAggregateInputType | true
    _avg?: DeviceAvgAggregateInputType
    _sum?: DeviceSumAggregateInputType
    _min?: DeviceMinAggregateInputType
    _max?: DeviceMaxAggregateInputType
  }

  export type DeviceGroupByOutputType = {
    id: string
    classKey: string
    grams: number
    timestamp: string
    _count: DeviceCountAggregateOutputType | null
    _avg: DeviceAvgAggregateOutputType | null
    _sum: DeviceSumAggregateOutputType | null
    _min: DeviceMinAggregateOutputType | null
    _max: DeviceMaxAggregateOutputType | null
  }

  type GetDeviceGroupByPayload<T extends DeviceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DeviceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DeviceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DeviceGroupByOutputType[P]>
            : GetScalarType<T[P], DeviceGroupByOutputType[P]>
        }
      >
    >


  export type DeviceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classKey?: boolean
    grams?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["device"]>

  export type DeviceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classKey?: boolean
    grams?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["device"]>

  export type DeviceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classKey?: boolean
    grams?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["device"]>

  export type DeviceSelectScalar = {
    id?: boolean
    classKey?: boolean
    grams?: boolean
    timestamp?: boolean
  }

  export type DeviceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "classKey" | "grams" | "timestamp", ExtArgs["result"]["device"]>

  export type $DevicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Device"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      classKey: string
      grams: number
      timestamp: string
    }, ExtArgs["result"]["device"]>
    composites: {}
  }

  type DeviceGetPayload<S extends boolean | null | undefined | DeviceDefaultArgs> = $Result.GetResult<Prisma.$DevicePayload, S>

  type DeviceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DeviceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DeviceCountAggregateInputType | true
    }

  export interface DeviceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Device'], meta: { name: 'Device' } }
    /**
     * Find zero or one Device that matches the filter.
     * @param {DeviceFindUniqueArgs} args - Arguments to find a Device
     * @example
     * // Get one Device
     * const device = await prisma.device.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DeviceFindUniqueArgs>(args: SelectSubset<T, DeviceFindUniqueArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Device that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DeviceFindUniqueOrThrowArgs} args - Arguments to find a Device
     * @example
     * // Get one Device
     * const device = await prisma.device.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DeviceFindUniqueOrThrowArgs>(args: SelectSubset<T, DeviceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Device that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceFindFirstArgs} args - Arguments to find a Device
     * @example
     * // Get one Device
     * const device = await prisma.device.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DeviceFindFirstArgs>(args?: SelectSubset<T, DeviceFindFirstArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Device that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceFindFirstOrThrowArgs} args - Arguments to find a Device
     * @example
     * // Get one Device
     * const device = await prisma.device.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DeviceFindFirstOrThrowArgs>(args?: SelectSubset<T, DeviceFindFirstOrThrowArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Devices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Devices
     * const devices = await prisma.device.findMany()
     * 
     * // Get first 10 Devices
     * const devices = await prisma.device.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const deviceWithIdOnly = await prisma.device.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DeviceFindManyArgs>(args?: SelectSubset<T, DeviceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Device.
     * @param {DeviceCreateArgs} args - Arguments to create a Device.
     * @example
     * // Create one Device
     * const Device = await prisma.device.create({
     *   data: {
     *     // ... data to create a Device
     *   }
     * })
     * 
     */
    create<T extends DeviceCreateArgs>(args: SelectSubset<T, DeviceCreateArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Devices.
     * @param {DeviceCreateManyArgs} args - Arguments to create many Devices.
     * @example
     * // Create many Devices
     * const device = await prisma.device.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DeviceCreateManyArgs>(args?: SelectSubset<T, DeviceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Devices and returns the data saved in the database.
     * @param {DeviceCreateManyAndReturnArgs} args - Arguments to create many Devices.
     * @example
     * // Create many Devices
     * const device = await prisma.device.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Devices and only return the `id`
     * const deviceWithIdOnly = await prisma.device.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DeviceCreateManyAndReturnArgs>(args?: SelectSubset<T, DeviceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Device.
     * @param {DeviceDeleteArgs} args - Arguments to delete one Device.
     * @example
     * // Delete one Device
     * const Device = await prisma.device.delete({
     *   where: {
     *     // ... filter to delete one Device
     *   }
     * })
     * 
     */
    delete<T extends DeviceDeleteArgs>(args: SelectSubset<T, DeviceDeleteArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Device.
     * @param {DeviceUpdateArgs} args - Arguments to update one Device.
     * @example
     * // Update one Device
     * const device = await prisma.device.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DeviceUpdateArgs>(args: SelectSubset<T, DeviceUpdateArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Devices.
     * @param {DeviceDeleteManyArgs} args - Arguments to filter Devices to delete.
     * @example
     * // Delete a few Devices
     * const { count } = await prisma.device.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DeviceDeleteManyArgs>(args?: SelectSubset<T, DeviceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Devices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Devices
     * const device = await prisma.device.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DeviceUpdateManyArgs>(args: SelectSubset<T, DeviceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Devices and returns the data updated in the database.
     * @param {DeviceUpdateManyAndReturnArgs} args - Arguments to update many Devices.
     * @example
     * // Update many Devices
     * const device = await prisma.device.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Devices and only return the `id`
     * const deviceWithIdOnly = await prisma.device.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DeviceUpdateManyAndReturnArgs>(args: SelectSubset<T, DeviceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Device.
     * @param {DeviceUpsertArgs} args - Arguments to update or create a Device.
     * @example
     * // Update or create a Device
     * const device = await prisma.device.upsert({
     *   create: {
     *     // ... data to create a Device
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Device we want to update
     *   }
     * })
     */
    upsert<T extends DeviceUpsertArgs>(args: SelectSubset<T, DeviceUpsertArgs<ExtArgs>>): Prisma__DeviceClient<$Result.GetResult<Prisma.$DevicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Devices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceCountArgs} args - Arguments to filter Devices to count.
     * @example
     * // Count the number of Devices
     * const count = await prisma.device.count({
     *   where: {
     *     // ... the filter for the Devices we want to count
     *   }
     * })
    **/
    count<T extends DeviceCountArgs>(
      args?: Subset<T, DeviceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DeviceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Device.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DeviceAggregateArgs>(args: Subset<T, DeviceAggregateArgs>): Prisma.PrismaPromise<GetDeviceAggregateType<T>>

    /**
     * Group by Device.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeviceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DeviceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DeviceGroupByArgs['orderBy'] }
        : { orderBy?: DeviceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DeviceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeviceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Device model
   */
  readonly fields: DeviceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Device.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DeviceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Device model
   */
  interface DeviceFieldRefs {
    readonly id: FieldRef<"Device", 'String'>
    readonly classKey: FieldRef<"Device", 'String'>
    readonly grams: FieldRef<"Device", 'Int'>
    readonly timestamp: FieldRef<"Device", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Device findUnique
   */
  export type DeviceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter, which Device to fetch.
     */
    where: DeviceWhereUniqueInput
  }

  /**
   * Device findUniqueOrThrow
   */
  export type DeviceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter, which Device to fetch.
     */
    where: DeviceWhereUniqueInput
  }

  /**
   * Device findFirst
   */
  export type DeviceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter, which Device to fetch.
     */
    where?: DeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Devices to fetch.
     */
    orderBy?: DeviceOrderByWithRelationInput | DeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Devices.
     */
    cursor?: DeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Devices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Devices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Devices.
     */
    distinct?: DeviceScalarFieldEnum | DeviceScalarFieldEnum[]
  }

  /**
   * Device findFirstOrThrow
   */
  export type DeviceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter, which Device to fetch.
     */
    where?: DeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Devices to fetch.
     */
    orderBy?: DeviceOrderByWithRelationInput | DeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Devices.
     */
    cursor?: DeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Devices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Devices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Devices.
     */
    distinct?: DeviceScalarFieldEnum | DeviceScalarFieldEnum[]
  }

  /**
   * Device findMany
   */
  export type DeviceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter, which Devices to fetch.
     */
    where?: DeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Devices to fetch.
     */
    orderBy?: DeviceOrderByWithRelationInput | DeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Devices.
     */
    cursor?: DeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Devices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Devices.
     */
    skip?: number
    distinct?: DeviceScalarFieldEnum | DeviceScalarFieldEnum[]
  }

  /**
   * Device create
   */
  export type DeviceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * The data needed to create a Device.
     */
    data: XOR<DeviceCreateInput, DeviceUncheckedCreateInput>
  }

  /**
   * Device createMany
   */
  export type DeviceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Devices.
     */
    data: DeviceCreateManyInput | DeviceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Device createManyAndReturn
   */
  export type DeviceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * The data used to create many Devices.
     */
    data: DeviceCreateManyInput | DeviceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Device update
   */
  export type DeviceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * The data needed to update a Device.
     */
    data: XOR<DeviceUpdateInput, DeviceUncheckedUpdateInput>
    /**
     * Choose, which Device to update.
     */
    where: DeviceWhereUniqueInput
  }

  /**
   * Device updateMany
   */
  export type DeviceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Devices.
     */
    data: XOR<DeviceUpdateManyMutationInput, DeviceUncheckedUpdateManyInput>
    /**
     * Filter which Devices to update
     */
    where?: DeviceWhereInput
    /**
     * Limit how many Devices to update.
     */
    limit?: number
  }

  /**
   * Device updateManyAndReturn
   */
  export type DeviceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * The data used to update Devices.
     */
    data: XOR<DeviceUpdateManyMutationInput, DeviceUncheckedUpdateManyInput>
    /**
     * Filter which Devices to update
     */
    where?: DeviceWhereInput
    /**
     * Limit how many Devices to update.
     */
    limit?: number
  }

  /**
   * Device upsert
   */
  export type DeviceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * The filter to search for the Device to update in case it exists.
     */
    where: DeviceWhereUniqueInput
    /**
     * In case the Device found by the `where` argument doesn't exist, create a new Device with this data.
     */
    create: XOR<DeviceCreateInput, DeviceUncheckedCreateInput>
    /**
     * In case the Device was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DeviceUpdateInput, DeviceUncheckedUpdateInput>
  }

  /**
   * Device delete
   */
  export type DeviceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
    /**
     * Filter which Device to delete.
     */
    where: DeviceWhereUniqueInput
  }

  /**
   * Device deleteMany
   */
  export type DeviceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Devices to delete
     */
    where?: DeviceWhereInput
    /**
     * Limit how many Devices to delete.
     */
    limit?: number
  }

  /**
   * Device without action
   */
  export type DeviceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Device
     */
    select?: DeviceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Device
     */
    omit?: DeviceOmit<ExtArgs> | null
  }


  /**
   * Model SystemLog
   */

  export type AggregateSystemLog = {
    _count: SystemLogCountAggregateOutputType | null
    _avg: SystemLogAvgAggregateOutputType | null
    _sum: SystemLogSumAggregateOutputType | null
    _min: SystemLogMinAggregateOutputType | null
    _max: SystemLogMaxAggregateOutputType | null
  }

  export type SystemLogAvgAggregateOutputType = {
    id: number | null
  }

  export type SystemLogSumAggregateOutputType = {
    id: bigint | null
  }

  export type SystemLogMinAggregateOutputType = {
    id: bigint | null
    timestamp: string | null
    source: string | null
    classKey: string | null
    payload: string | null
    status: string | null
  }

  export type SystemLogMaxAggregateOutputType = {
    id: bigint | null
    timestamp: string | null
    source: string | null
    classKey: string | null
    payload: string | null
    status: string | null
  }

  export type SystemLogCountAggregateOutputType = {
    id: number
    timestamp: number
    source: number
    classKey: number
    payload: number
    status: number
    _all: number
  }


  export type SystemLogAvgAggregateInputType = {
    id?: true
  }

  export type SystemLogSumAggregateInputType = {
    id?: true
  }

  export type SystemLogMinAggregateInputType = {
    id?: true
    timestamp?: true
    source?: true
    classKey?: true
    payload?: true
    status?: true
  }

  export type SystemLogMaxAggregateInputType = {
    id?: true
    timestamp?: true
    source?: true
    classKey?: true
    payload?: true
    status?: true
  }

  export type SystemLogCountAggregateInputType = {
    id?: true
    timestamp?: true
    source?: true
    classKey?: true
    payload?: true
    status?: true
    _all?: true
  }

  export type SystemLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemLog to aggregate.
     */
    where?: SystemLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemLogs to fetch.
     */
    orderBy?: SystemLogOrderByWithRelationInput | SystemLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemLogs
    **/
    _count?: true | SystemLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SystemLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SystemLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemLogMaxAggregateInputType
  }

  export type GetSystemLogAggregateType<T extends SystemLogAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemLog[P]>
      : GetScalarType<T[P], AggregateSystemLog[P]>
  }




  export type SystemLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemLogWhereInput
    orderBy?: SystemLogOrderByWithAggregationInput | SystemLogOrderByWithAggregationInput[]
    by: SystemLogScalarFieldEnum[] | SystemLogScalarFieldEnum
    having?: SystemLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemLogCountAggregateInputType | true
    _avg?: SystemLogAvgAggregateInputType
    _sum?: SystemLogSumAggregateInputType
    _min?: SystemLogMinAggregateInputType
    _max?: SystemLogMaxAggregateInputType
  }

  export type SystemLogGroupByOutputType = {
    id: bigint
    timestamp: string
    source: string
    classKey: string
    payload: string
    status: string
    _count: SystemLogCountAggregateOutputType | null
    _avg: SystemLogAvgAggregateOutputType | null
    _sum: SystemLogSumAggregateOutputType | null
    _min: SystemLogMinAggregateOutputType | null
    _max: SystemLogMaxAggregateOutputType | null
  }

  type GetSystemLogGroupByPayload<T extends SystemLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemLogGroupByOutputType[P]>
            : GetScalarType<T[P], SystemLogGroupByOutputType[P]>
        }
      >
    >


  export type SystemLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    source?: boolean
    classKey?: boolean
    payload?: boolean
    status?: boolean
  }, ExtArgs["result"]["systemLog"]>

  export type SystemLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    source?: boolean
    classKey?: boolean
    payload?: boolean
    status?: boolean
  }, ExtArgs["result"]["systemLog"]>

  export type SystemLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    source?: boolean
    classKey?: boolean
    payload?: boolean
    status?: boolean
  }, ExtArgs["result"]["systemLog"]>

  export type SystemLogSelectScalar = {
    id?: boolean
    timestamp?: boolean
    source?: boolean
    classKey?: boolean
    payload?: boolean
    status?: boolean
  }

  export type SystemLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "timestamp" | "source" | "classKey" | "payload" | "status", ExtArgs["result"]["systemLog"]>

  export type $SystemLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      timestamp: string
      source: string
      classKey: string
      payload: string
      status: string
    }, ExtArgs["result"]["systemLog"]>
    composites: {}
  }

  type SystemLogGetPayload<S extends boolean | null | undefined | SystemLogDefaultArgs> = $Result.GetResult<Prisma.$SystemLogPayload, S>

  type SystemLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SystemLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SystemLogCountAggregateInputType | true
    }

  export interface SystemLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemLog'], meta: { name: 'SystemLog' } }
    /**
     * Find zero or one SystemLog that matches the filter.
     * @param {SystemLogFindUniqueArgs} args - Arguments to find a SystemLog
     * @example
     * // Get one SystemLog
     * const systemLog = await prisma.systemLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemLogFindUniqueArgs>(args: SelectSubset<T, SystemLogFindUniqueArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SystemLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SystemLogFindUniqueOrThrowArgs} args - Arguments to find a SystemLog
     * @example
     * // Get one SystemLog
     * const systemLog = await prisma.systemLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemLogFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogFindFirstArgs} args - Arguments to find a SystemLog
     * @example
     * // Get one SystemLog
     * const systemLog = await prisma.systemLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemLogFindFirstArgs>(args?: SelectSubset<T, SystemLogFindFirstArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogFindFirstOrThrowArgs} args - Arguments to find a SystemLog
     * @example
     * // Get one SystemLog
     * const systemLog = await prisma.systemLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemLogFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SystemLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemLogs
     * const systemLogs = await prisma.systemLog.findMany()
     * 
     * // Get first 10 SystemLogs
     * const systemLogs = await prisma.systemLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemLogWithIdOnly = await prisma.systemLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemLogFindManyArgs>(args?: SelectSubset<T, SystemLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SystemLog.
     * @param {SystemLogCreateArgs} args - Arguments to create a SystemLog.
     * @example
     * // Create one SystemLog
     * const SystemLog = await prisma.systemLog.create({
     *   data: {
     *     // ... data to create a SystemLog
     *   }
     * })
     * 
     */
    create<T extends SystemLogCreateArgs>(args: SelectSubset<T, SystemLogCreateArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SystemLogs.
     * @param {SystemLogCreateManyArgs} args - Arguments to create many SystemLogs.
     * @example
     * // Create many SystemLogs
     * const systemLog = await prisma.systemLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemLogCreateManyArgs>(args?: SelectSubset<T, SystemLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemLogs and returns the data saved in the database.
     * @param {SystemLogCreateManyAndReturnArgs} args - Arguments to create many SystemLogs.
     * @example
     * // Create many SystemLogs
     * const systemLog = await prisma.systemLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemLogs and only return the `id`
     * const systemLogWithIdOnly = await prisma.systemLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemLogCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SystemLog.
     * @param {SystemLogDeleteArgs} args - Arguments to delete one SystemLog.
     * @example
     * // Delete one SystemLog
     * const SystemLog = await prisma.systemLog.delete({
     *   where: {
     *     // ... filter to delete one SystemLog
     *   }
     * })
     * 
     */
    delete<T extends SystemLogDeleteArgs>(args: SelectSubset<T, SystemLogDeleteArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SystemLog.
     * @param {SystemLogUpdateArgs} args - Arguments to update one SystemLog.
     * @example
     * // Update one SystemLog
     * const systemLog = await prisma.systemLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemLogUpdateArgs>(args: SelectSubset<T, SystemLogUpdateArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SystemLogs.
     * @param {SystemLogDeleteManyArgs} args - Arguments to filter SystemLogs to delete.
     * @example
     * // Delete a few SystemLogs
     * const { count } = await prisma.systemLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemLogDeleteManyArgs>(args?: SelectSubset<T, SystemLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemLogs
     * const systemLog = await prisma.systemLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemLogUpdateManyArgs>(args: SelectSubset<T, SystemLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemLogs and returns the data updated in the database.
     * @param {SystemLogUpdateManyAndReturnArgs} args - Arguments to update many SystemLogs.
     * @example
     * // Update many SystemLogs
     * const systemLog = await prisma.systemLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SystemLogs and only return the `id`
     * const systemLogWithIdOnly = await prisma.systemLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SystemLogUpdateManyAndReturnArgs>(args: SelectSubset<T, SystemLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SystemLog.
     * @param {SystemLogUpsertArgs} args - Arguments to update or create a SystemLog.
     * @example
     * // Update or create a SystemLog
     * const systemLog = await prisma.systemLog.upsert({
     *   create: {
     *     // ... data to create a SystemLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemLog we want to update
     *   }
     * })
     */
    upsert<T extends SystemLogUpsertArgs>(args: SelectSubset<T, SystemLogUpsertArgs<ExtArgs>>): Prisma__SystemLogClient<$Result.GetResult<Prisma.$SystemLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SystemLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogCountArgs} args - Arguments to filter SystemLogs to count.
     * @example
     * // Count the number of SystemLogs
     * const count = await prisma.systemLog.count({
     *   where: {
     *     // ... the filter for the SystemLogs we want to count
     *   }
     * })
    **/
    count<T extends SystemLogCountArgs>(
      args?: Subset<T, SystemLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SystemLogAggregateArgs>(args: Subset<T, SystemLogAggregateArgs>): Prisma.PrismaPromise<GetSystemLogAggregateType<T>>

    /**
     * Group by SystemLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SystemLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemLogGroupByArgs['orderBy'] }
        : { orderBy?: SystemLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SystemLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemLog model
   */
  readonly fields: SystemLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SystemLog model
   */
  interface SystemLogFieldRefs {
    readonly id: FieldRef<"SystemLog", 'BigInt'>
    readonly timestamp: FieldRef<"SystemLog", 'String'>
    readonly source: FieldRef<"SystemLog", 'String'>
    readonly classKey: FieldRef<"SystemLog", 'String'>
    readonly payload: FieldRef<"SystemLog", 'String'>
    readonly status: FieldRef<"SystemLog", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SystemLog findUnique
   */
  export type SystemLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter, which SystemLog to fetch.
     */
    where: SystemLogWhereUniqueInput
  }

  /**
   * SystemLog findUniqueOrThrow
   */
  export type SystemLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter, which SystemLog to fetch.
     */
    where: SystemLogWhereUniqueInput
  }

  /**
   * SystemLog findFirst
   */
  export type SystemLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter, which SystemLog to fetch.
     */
    where?: SystemLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemLogs to fetch.
     */
    orderBy?: SystemLogOrderByWithRelationInput | SystemLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemLogs.
     */
    cursor?: SystemLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemLogs.
     */
    distinct?: SystemLogScalarFieldEnum | SystemLogScalarFieldEnum[]
  }

  /**
   * SystemLog findFirstOrThrow
   */
  export type SystemLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter, which SystemLog to fetch.
     */
    where?: SystemLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemLogs to fetch.
     */
    orderBy?: SystemLogOrderByWithRelationInput | SystemLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemLogs.
     */
    cursor?: SystemLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemLogs.
     */
    distinct?: SystemLogScalarFieldEnum | SystemLogScalarFieldEnum[]
  }

  /**
   * SystemLog findMany
   */
  export type SystemLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter, which SystemLogs to fetch.
     */
    where?: SystemLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemLogs to fetch.
     */
    orderBy?: SystemLogOrderByWithRelationInput | SystemLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemLogs.
     */
    cursor?: SystemLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemLogs.
     */
    skip?: number
    distinct?: SystemLogScalarFieldEnum | SystemLogScalarFieldEnum[]
  }

  /**
   * SystemLog create
   */
  export type SystemLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * The data needed to create a SystemLog.
     */
    data: XOR<SystemLogCreateInput, SystemLogUncheckedCreateInput>
  }

  /**
   * SystemLog createMany
   */
  export type SystemLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemLogs.
     */
    data: SystemLogCreateManyInput | SystemLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemLog createManyAndReturn
   */
  export type SystemLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * The data used to create many SystemLogs.
     */
    data: SystemLogCreateManyInput | SystemLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemLog update
   */
  export type SystemLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * The data needed to update a SystemLog.
     */
    data: XOR<SystemLogUpdateInput, SystemLogUncheckedUpdateInput>
    /**
     * Choose, which SystemLog to update.
     */
    where: SystemLogWhereUniqueInput
  }

  /**
   * SystemLog updateMany
   */
  export type SystemLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemLogs.
     */
    data: XOR<SystemLogUpdateManyMutationInput, SystemLogUncheckedUpdateManyInput>
    /**
     * Filter which SystemLogs to update
     */
    where?: SystemLogWhereInput
    /**
     * Limit how many SystemLogs to update.
     */
    limit?: number
  }

  /**
   * SystemLog updateManyAndReturn
   */
  export type SystemLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * The data used to update SystemLogs.
     */
    data: XOR<SystemLogUpdateManyMutationInput, SystemLogUncheckedUpdateManyInput>
    /**
     * Filter which SystemLogs to update
     */
    where?: SystemLogWhereInput
    /**
     * Limit how many SystemLogs to update.
     */
    limit?: number
  }

  /**
   * SystemLog upsert
   */
  export type SystemLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * The filter to search for the SystemLog to update in case it exists.
     */
    where: SystemLogWhereUniqueInput
    /**
     * In case the SystemLog found by the `where` argument doesn't exist, create a new SystemLog with this data.
     */
    create: XOR<SystemLogCreateInput, SystemLogUncheckedCreateInput>
    /**
     * In case the SystemLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemLogUpdateInput, SystemLogUncheckedUpdateInput>
  }

  /**
   * SystemLog delete
   */
  export type SystemLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
    /**
     * Filter which SystemLog to delete.
     */
    where: SystemLogWhereUniqueInput
  }

  /**
   * SystemLog deleteMany
   */
  export type SystemLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemLogs to delete
     */
    where?: SystemLogWhereInput
    /**
     * Limit how many SystemLogs to delete.
     */
    limit?: number
  }

  /**
   * SystemLog without action
   */
  export type SystemLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemLog
     */
    select?: SystemLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemLog
     */
    omit?: SystemLogOmit<ExtArgs> | null
  }


  /**
   * Model ProcessingLog
   */

  export type AggregateProcessingLog = {
    _count: ProcessingLogCountAggregateOutputType | null
    _avg: ProcessingLogAvgAggregateOutputType | null
    _sum: ProcessingLogSumAggregateOutputType | null
    _min: ProcessingLogMinAggregateOutputType | null
    _max: ProcessingLogMaxAggregateOutputType | null
  }

  export type ProcessingLogAvgAggregateOutputType = {
    id: number | null
    measuredWeight: number | null
  }

  export type ProcessingLogSumAggregateOutputType = {
    id: bigint | null
    measuredWeight: number | null
  }

  export type ProcessingLogMinAggregateOutputType = {
    id: bigint | null
    classIndexId: string | null
    classKey: string | null
    measuredWeight: number | null
    weightRange: string | null
    assignedCrate: string | null
    crateId: string | null
    timestamp: string | null
    conveyorStation: string | null
    sensorStatus: string | null
    processingStatus: string | null
  }

  export type ProcessingLogMaxAggregateOutputType = {
    id: bigint | null
    classIndexId: string | null
    classKey: string | null
    measuredWeight: number | null
    weightRange: string | null
    assignedCrate: string | null
    crateId: string | null
    timestamp: string | null
    conveyorStation: string | null
    sensorStatus: string | null
    processingStatus: string | null
  }

  export type ProcessingLogCountAggregateOutputType = {
    id: number
    classIndexId: number
    classKey: number
    measuredWeight: number
    weightRange: number
    assignedCrate: number
    crateId: number
    timestamp: number
    conveyorStation: number
    sensorStatus: number
    processingStatus: number
    _all: number
  }


  export type ProcessingLogAvgAggregateInputType = {
    id?: true
    measuredWeight?: true
  }

  export type ProcessingLogSumAggregateInputType = {
    id?: true
    measuredWeight?: true
  }

  export type ProcessingLogMinAggregateInputType = {
    id?: true
    classIndexId?: true
    classKey?: true
    measuredWeight?: true
    weightRange?: true
    assignedCrate?: true
    crateId?: true
    timestamp?: true
    conveyorStation?: true
    sensorStatus?: true
    processingStatus?: true
  }

  export type ProcessingLogMaxAggregateInputType = {
    id?: true
    classIndexId?: true
    classKey?: true
    measuredWeight?: true
    weightRange?: true
    assignedCrate?: true
    crateId?: true
    timestamp?: true
    conveyorStation?: true
    sensorStatus?: true
    processingStatus?: true
  }

  export type ProcessingLogCountAggregateInputType = {
    id?: true
    classIndexId?: true
    classKey?: true
    measuredWeight?: true
    weightRange?: true
    assignedCrate?: true
    crateId?: true
    timestamp?: true
    conveyorStation?: true
    sensorStatus?: true
    processingStatus?: true
    _all?: true
  }

  export type ProcessingLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProcessingLog to aggregate.
     */
    where?: ProcessingLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessingLogs to fetch.
     */
    orderBy?: ProcessingLogOrderByWithRelationInput | ProcessingLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProcessingLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessingLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessingLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProcessingLogs
    **/
    _count?: true | ProcessingLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProcessingLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProcessingLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProcessingLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProcessingLogMaxAggregateInputType
  }

  export type GetProcessingLogAggregateType<T extends ProcessingLogAggregateArgs> = {
        [P in keyof T & keyof AggregateProcessingLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProcessingLog[P]>
      : GetScalarType<T[P], AggregateProcessingLog[P]>
  }




  export type ProcessingLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcessingLogWhereInput
    orderBy?: ProcessingLogOrderByWithAggregationInput | ProcessingLogOrderByWithAggregationInput[]
    by: ProcessingLogScalarFieldEnum[] | ProcessingLogScalarFieldEnum
    having?: ProcessingLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProcessingLogCountAggregateInputType | true
    _avg?: ProcessingLogAvgAggregateInputType
    _sum?: ProcessingLogSumAggregateInputType
    _min?: ProcessingLogMinAggregateInputType
    _max?: ProcessingLogMaxAggregateInputType
  }

  export type ProcessingLogGroupByOutputType = {
    id: bigint
    classIndexId: string | null
    classKey: string
    measuredWeight: number
    weightRange: string | null
    assignedCrate: string | null
    crateId: string | null
    timestamp: string
    conveyorStation: string | null
    sensorStatus: string | null
    processingStatus: string
    _count: ProcessingLogCountAggregateOutputType | null
    _avg: ProcessingLogAvgAggregateOutputType | null
    _sum: ProcessingLogSumAggregateOutputType | null
    _min: ProcessingLogMinAggregateOutputType | null
    _max: ProcessingLogMaxAggregateOutputType | null
  }

  type GetProcessingLogGroupByPayload<T extends ProcessingLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProcessingLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProcessingLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProcessingLogGroupByOutputType[P]>
            : GetScalarType<T[P], ProcessingLogGroupByOutputType[P]>
        }
      >
    >


  export type ProcessingLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classIndexId?: boolean
    classKey?: boolean
    measuredWeight?: boolean
    weightRange?: boolean
    assignedCrate?: boolean
    crateId?: boolean
    timestamp?: boolean
    conveyorStation?: boolean
    sensorStatus?: boolean
    processingStatus?: boolean
  }, ExtArgs["result"]["processingLog"]>

  export type ProcessingLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classIndexId?: boolean
    classKey?: boolean
    measuredWeight?: boolean
    weightRange?: boolean
    assignedCrate?: boolean
    crateId?: boolean
    timestamp?: boolean
    conveyorStation?: boolean
    sensorStatus?: boolean
    processingStatus?: boolean
  }, ExtArgs["result"]["processingLog"]>

  export type ProcessingLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    classIndexId?: boolean
    classKey?: boolean
    measuredWeight?: boolean
    weightRange?: boolean
    assignedCrate?: boolean
    crateId?: boolean
    timestamp?: boolean
    conveyorStation?: boolean
    sensorStatus?: boolean
    processingStatus?: boolean
  }, ExtArgs["result"]["processingLog"]>

  export type ProcessingLogSelectScalar = {
    id?: boolean
    classIndexId?: boolean
    classKey?: boolean
    measuredWeight?: boolean
    weightRange?: boolean
    assignedCrate?: boolean
    crateId?: boolean
    timestamp?: boolean
    conveyorStation?: boolean
    sensorStatus?: boolean
    processingStatus?: boolean
  }

  export type ProcessingLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "classIndexId" | "classKey" | "measuredWeight" | "weightRange" | "assignedCrate" | "crateId" | "timestamp" | "conveyorStation" | "sensorStatus" | "processingStatus", ExtArgs["result"]["processingLog"]>

  export type $ProcessingLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProcessingLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      classIndexId: string | null
      classKey: string
      measuredWeight: number
      weightRange: string | null
      assignedCrate: string | null
      crateId: string | null
      timestamp: string
      conveyorStation: string | null
      sensorStatus: string | null
      processingStatus: string
    }, ExtArgs["result"]["processingLog"]>
    composites: {}
  }

  type ProcessingLogGetPayload<S extends boolean | null | undefined | ProcessingLogDefaultArgs> = $Result.GetResult<Prisma.$ProcessingLogPayload, S>

  type ProcessingLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProcessingLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProcessingLogCountAggregateInputType | true
    }

  export interface ProcessingLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProcessingLog'], meta: { name: 'ProcessingLog' } }
    /**
     * Find zero or one ProcessingLog that matches the filter.
     * @param {ProcessingLogFindUniqueArgs} args - Arguments to find a ProcessingLog
     * @example
     * // Get one ProcessingLog
     * const processingLog = await prisma.processingLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProcessingLogFindUniqueArgs>(args: SelectSubset<T, ProcessingLogFindUniqueArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProcessingLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProcessingLogFindUniqueOrThrowArgs} args - Arguments to find a ProcessingLog
     * @example
     * // Get one ProcessingLog
     * const processingLog = await prisma.processingLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProcessingLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ProcessingLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProcessingLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogFindFirstArgs} args - Arguments to find a ProcessingLog
     * @example
     * // Get one ProcessingLog
     * const processingLog = await prisma.processingLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProcessingLogFindFirstArgs>(args?: SelectSubset<T, ProcessingLogFindFirstArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProcessingLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogFindFirstOrThrowArgs} args - Arguments to find a ProcessingLog
     * @example
     * // Get one ProcessingLog
     * const processingLog = await prisma.processingLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProcessingLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ProcessingLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProcessingLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProcessingLogs
     * const processingLogs = await prisma.processingLog.findMany()
     * 
     * // Get first 10 ProcessingLogs
     * const processingLogs = await prisma.processingLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const processingLogWithIdOnly = await prisma.processingLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProcessingLogFindManyArgs>(args?: SelectSubset<T, ProcessingLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProcessingLog.
     * @param {ProcessingLogCreateArgs} args - Arguments to create a ProcessingLog.
     * @example
     * // Create one ProcessingLog
     * const ProcessingLog = await prisma.processingLog.create({
     *   data: {
     *     // ... data to create a ProcessingLog
     *   }
     * })
     * 
     */
    create<T extends ProcessingLogCreateArgs>(args: SelectSubset<T, ProcessingLogCreateArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProcessingLogs.
     * @param {ProcessingLogCreateManyArgs} args - Arguments to create many ProcessingLogs.
     * @example
     * // Create many ProcessingLogs
     * const processingLog = await prisma.processingLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProcessingLogCreateManyArgs>(args?: SelectSubset<T, ProcessingLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProcessingLogs and returns the data saved in the database.
     * @param {ProcessingLogCreateManyAndReturnArgs} args - Arguments to create many ProcessingLogs.
     * @example
     * // Create many ProcessingLogs
     * const processingLog = await prisma.processingLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProcessingLogs and only return the `id`
     * const processingLogWithIdOnly = await prisma.processingLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProcessingLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ProcessingLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProcessingLog.
     * @param {ProcessingLogDeleteArgs} args - Arguments to delete one ProcessingLog.
     * @example
     * // Delete one ProcessingLog
     * const ProcessingLog = await prisma.processingLog.delete({
     *   where: {
     *     // ... filter to delete one ProcessingLog
     *   }
     * })
     * 
     */
    delete<T extends ProcessingLogDeleteArgs>(args: SelectSubset<T, ProcessingLogDeleteArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProcessingLog.
     * @param {ProcessingLogUpdateArgs} args - Arguments to update one ProcessingLog.
     * @example
     * // Update one ProcessingLog
     * const processingLog = await prisma.processingLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProcessingLogUpdateArgs>(args: SelectSubset<T, ProcessingLogUpdateArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProcessingLogs.
     * @param {ProcessingLogDeleteManyArgs} args - Arguments to filter ProcessingLogs to delete.
     * @example
     * // Delete a few ProcessingLogs
     * const { count } = await prisma.processingLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProcessingLogDeleteManyArgs>(args?: SelectSubset<T, ProcessingLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProcessingLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProcessingLogs
     * const processingLog = await prisma.processingLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProcessingLogUpdateManyArgs>(args: SelectSubset<T, ProcessingLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProcessingLogs and returns the data updated in the database.
     * @param {ProcessingLogUpdateManyAndReturnArgs} args - Arguments to update many ProcessingLogs.
     * @example
     * // Update many ProcessingLogs
     * const processingLog = await prisma.processingLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProcessingLogs and only return the `id`
     * const processingLogWithIdOnly = await prisma.processingLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProcessingLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ProcessingLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProcessingLog.
     * @param {ProcessingLogUpsertArgs} args - Arguments to update or create a ProcessingLog.
     * @example
     * // Update or create a ProcessingLog
     * const processingLog = await prisma.processingLog.upsert({
     *   create: {
     *     // ... data to create a ProcessingLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProcessingLog we want to update
     *   }
     * })
     */
    upsert<T extends ProcessingLogUpsertArgs>(args: SelectSubset<T, ProcessingLogUpsertArgs<ExtArgs>>): Prisma__ProcessingLogClient<$Result.GetResult<Prisma.$ProcessingLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProcessingLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogCountArgs} args - Arguments to filter ProcessingLogs to count.
     * @example
     * // Count the number of ProcessingLogs
     * const count = await prisma.processingLog.count({
     *   where: {
     *     // ... the filter for the ProcessingLogs we want to count
     *   }
     * })
    **/
    count<T extends ProcessingLogCountArgs>(
      args?: Subset<T, ProcessingLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProcessingLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProcessingLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProcessingLogAggregateArgs>(args: Subset<T, ProcessingLogAggregateArgs>): Prisma.PrismaPromise<GetProcessingLogAggregateType<T>>

    /**
     * Group by ProcessingLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessingLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProcessingLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProcessingLogGroupByArgs['orderBy'] }
        : { orderBy?: ProcessingLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProcessingLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProcessingLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProcessingLog model
   */
  readonly fields: ProcessingLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProcessingLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProcessingLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProcessingLog model
   */
  interface ProcessingLogFieldRefs {
    readonly id: FieldRef<"ProcessingLog", 'BigInt'>
    readonly classIndexId: FieldRef<"ProcessingLog", 'String'>
    readonly classKey: FieldRef<"ProcessingLog", 'String'>
    readonly measuredWeight: FieldRef<"ProcessingLog", 'Int'>
    readonly weightRange: FieldRef<"ProcessingLog", 'String'>
    readonly assignedCrate: FieldRef<"ProcessingLog", 'String'>
    readonly crateId: FieldRef<"ProcessingLog", 'String'>
    readonly timestamp: FieldRef<"ProcessingLog", 'String'>
    readonly conveyorStation: FieldRef<"ProcessingLog", 'String'>
    readonly sensorStatus: FieldRef<"ProcessingLog", 'String'>
    readonly processingStatus: FieldRef<"ProcessingLog", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ProcessingLog findUnique
   */
  export type ProcessingLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter, which ProcessingLog to fetch.
     */
    where: ProcessingLogWhereUniqueInput
  }

  /**
   * ProcessingLog findUniqueOrThrow
   */
  export type ProcessingLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter, which ProcessingLog to fetch.
     */
    where: ProcessingLogWhereUniqueInput
  }

  /**
   * ProcessingLog findFirst
   */
  export type ProcessingLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter, which ProcessingLog to fetch.
     */
    where?: ProcessingLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessingLogs to fetch.
     */
    orderBy?: ProcessingLogOrderByWithRelationInput | ProcessingLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProcessingLogs.
     */
    cursor?: ProcessingLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessingLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessingLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProcessingLogs.
     */
    distinct?: ProcessingLogScalarFieldEnum | ProcessingLogScalarFieldEnum[]
  }

  /**
   * ProcessingLog findFirstOrThrow
   */
  export type ProcessingLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter, which ProcessingLog to fetch.
     */
    where?: ProcessingLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessingLogs to fetch.
     */
    orderBy?: ProcessingLogOrderByWithRelationInput | ProcessingLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProcessingLogs.
     */
    cursor?: ProcessingLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessingLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessingLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProcessingLogs.
     */
    distinct?: ProcessingLogScalarFieldEnum | ProcessingLogScalarFieldEnum[]
  }

  /**
   * ProcessingLog findMany
   */
  export type ProcessingLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter, which ProcessingLogs to fetch.
     */
    where?: ProcessingLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessingLogs to fetch.
     */
    orderBy?: ProcessingLogOrderByWithRelationInput | ProcessingLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProcessingLogs.
     */
    cursor?: ProcessingLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessingLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessingLogs.
     */
    skip?: number
    distinct?: ProcessingLogScalarFieldEnum | ProcessingLogScalarFieldEnum[]
  }

  /**
   * ProcessingLog create
   */
  export type ProcessingLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * The data needed to create a ProcessingLog.
     */
    data: XOR<ProcessingLogCreateInput, ProcessingLogUncheckedCreateInput>
  }

  /**
   * ProcessingLog createMany
   */
  export type ProcessingLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProcessingLogs.
     */
    data: ProcessingLogCreateManyInput | ProcessingLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProcessingLog createManyAndReturn
   */
  export type ProcessingLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * The data used to create many ProcessingLogs.
     */
    data: ProcessingLogCreateManyInput | ProcessingLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProcessingLog update
   */
  export type ProcessingLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * The data needed to update a ProcessingLog.
     */
    data: XOR<ProcessingLogUpdateInput, ProcessingLogUncheckedUpdateInput>
    /**
     * Choose, which ProcessingLog to update.
     */
    where: ProcessingLogWhereUniqueInput
  }

  /**
   * ProcessingLog updateMany
   */
  export type ProcessingLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProcessingLogs.
     */
    data: XOR<ProcessingLogUpdateManyMutationInput, ProcessingLogUncheckedUpdateManyInput>
    /**
     * Filter which ProcessingLogs to update
     */
    where?: ProcessingLogWhereInput
    /**
     * Limit how many ProcessingLogs to update.
     */
    limit?: number
  }

  /**
   * ProcessingLog updateManyAndReturn
   */
  export type ProcessingLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * The data used to update ProcessingLogs.
     */
    data: XOR<ProcessingLogUpdateManyMutationInput, ProcessingLogUncheckedUpdateManyInput>
    /**
     * Filter which ProcessingLogs to update
     */
    where?: ProcessingLogWhereInput
    /**
     * Limit how many ProcessingLogs to update.
     */
    limit?: number
  }

  /**
   * ProcessingLog upsert
   */
  export type ProcessingLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * The filter to search for the ProcessingLog to update in case it exists.
     */
    where: ProcessingLogWhereUniqueInput
    /**
     * In case the ProcessingLog found by the `where` argument doesn't exist, create a new ProcessingLog with this data.
     */
    create: XOR<ProcessingLogCreateInput, ProcessingLogUncheckedCreateInput>
    /**
     * In case the ProcessingLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProcessingLogUpdateInput, ProcessingLogUncheckedUpdateInput>
  }

  /**
   * ProcessingLog delete
   */
  export type ProcessingLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
    /**
     * Filter which ProcessingLog to delete.
     */
    where: ProcessingLogWhereUniqueInput
  }

  /**
   * ProcessingLog deleteMany
   */
  export type ProcessingLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProcessingLogs to delete
     */
    where?: ProcessingLogWhereInput
    /**
     * Limit how many ProcessingLogs to delete.
     */
    limit?: number
  }

  /**
   * ProcessingLog without action
   */
  export type ProcessingLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessingLog
     */
    select?: ProcessingLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessingLog
     */
    omit?: ProcessingLogOmit<ExtArgs> | null
  }


  /**
   * Model Crate
   */

  export type AggregateCrate = {
    _count: CrateCountAggregateOutputType | null
    _avg: CrateAvgAggregateOutputType | null
    _sum: CrateSumAggregateOutputType | null
    _min: CrateMinAggregateOutputType | null
    _max: CrateMaxAggregateOutputType | null
  }

  export type CrateAvgAggregateOutputType = {
    pineappleCount: number | null
    maxCapacity: number | null
    totalWeightGrams: number | null
  }

  export type CrateSumAggregateOutputType = {
    pineappleCount: number | null
    maxCapacity: number | null
    totalWeightGrams: number | null
  }

  export type CrateMinAggregateOutputType = {
    crateId: string | null
    classKey: string | null
    orderId: string | null
    pineappleCount: number | null
    maxCapacity: number | null
    totalWeightGrams: number | null
    status: string | null
    lastUpdated: string | null
    stationId: string | null
  }

  export type CrateMaxAggregateOutputType = {
    crateId: string | null
    classKey: string | null
    orderId: string | null
    pineappleCount: number | null
    maxCapacity: number | null
    totalWeightGrams: number | null
    status: string | null
    lastUpdated: string | null
    stationId: string | null
  }

  export type CrateCountAggregateOutputType = {
    crateId: number
    classKey: number
    orderId: number
    pineappleCount: number
    maxCapacity: number
    totalWeightGrams: number
    status: number
    lastUpdated: number
    stationId: number
    _all: number
  }


  export type CrateAvgAggregateInputType = {
    pineappleCount?: true
    maxCapacity?: true
    totalWeightGrams?: true
  }

  export type CrateSumAggregateInputType = {
    pineappleCount?: true
    maxCapacity?: true
    totalWeightGrams?: true
  }

  export type CrateMinAggregateInputType = {
    crateId?: true
    classKey?: true
    orderId?: true
    pineappleCount?: true
    maxCapacity?: true
    totalWeightGrams?: true
    status?: true
    lastUpdated?: true
    stationId?: true
  }

  export type CrateMaxAggregateInputType = {
    crateId?: true
    classKey?: true
    orderId?: true
    pineappleCount?: true
    maxCapacity?: true
    totalWeightGrams?: true
    status?: true
    lastUpdated?: true
    stationId?: true
  }

  export type CrateCountAggregateInputType = {
    crateId?: true
    classKey?: true
    orderId?: true
    pineappleCount?: true
    maxCapacity?: true
    totalWeightGrams?: true
    status?: true
    lastUpdated?: true
    stationId?: true
    _all?: true
  }

  export type CrateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Crate to aggregate.
     */
    where?: CrateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Crates to fetch.
     */
    orderBy?: CrateOrderByWithRelationInput | CrateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CrateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Crates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Crates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Crates
    **/
    _count?: true | CrateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CrateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CrateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CrateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CrateMaxAggregateInputType
  }

  export type GetCrateAggregateType<T extends CrateAggregateArgs> = {
        [P in keyof T & keyof AggregateCrate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCrate[P]>
      : GetScalarType<T[P], AggregateCrate[P]>
  }




  export type CrateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrateWhereInput
    orderBy?: CrateOrderByWithAggregationInput | CrateOrderByWithAggregationInput[]
    by: CrateScalarFieldEnum[] | CrateScalarFieldEnum
    having?: CrateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CrateCountAggregateInputType | true
    _avg?: CrateAvgAggregateInputType
    _sum?: CrateSumAggregateInputType
    _min?: CrateMinAggregateInputType
    _max?: CrateMaxAggregateInputType
  }

  export type CrateGroupByOutputType = {
    crateId: string
    classKey: string
    orderId: string
    pineappleCount: number
    maxCapacity: number
    totalWeightGrams: number
    status: string
    lastUpdated: string
    stationId: string
    _count: CrateCountAggregateOutputType | null
    _avg: CrateAvgAggregateOutputType | null
    _sum: CrateSumAggregateOutputType | null
    _min: CrateMinAggregateOutputType | null
    _max: CrateMaxAggregateOutputType | null
  }

  type GetCrateGroupByPayload<T extends CrateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CrateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CrateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CrateGroupByOutputType[P]>
            : GetScalarType<T[P], CrateGroupByOutputType[P]>
        }
      >
    >


  export type CrateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    crateId?: boolean
    classKey?: boolean
    orderId?: boolean
    pineappleCount?: boolean
    maxCapacity?: boolean
    totalWeightGrams?: boolean
    status?: boolean
    lastUpdated?: boolean
    stationId?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crate"]>

  export type CrateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    crateId?: boolean
    classKey?: boolean
    orderId?: boolean
    pineappleCount?: boolean
    maxCapacity?: boolean
    totalWeightGrams?: boolean
    status?: boolean
    lastUpdated?: boolean
    stationId?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crate"]>

  export type CrateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    crateId?: boolean
    classKey?: boolean
    orderId?: boolean
    pineappleCount?: boolean
    maxCapacity?: boolean
    totalWeightGrams?: boolean
    status?: boolean
    lastUpdated?: boolean
    stationId?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crate"]>

  export type CrateSelectScalar = {
    crateId?: boolean
    classKey?: boolean
    orderId?: boolean
    pineappleCount?: boolean
    maxCapacity?: boolean
    totalWeightGrams?: boolean
    status?: boolean
    lastUpdated?: boolean
    stationId?: boolean
  }

  export type CrateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"crateId" | "classKey" | "orderId" | "pineappleCount" | "maxCapacity" | "totalWeightGrams" | "status" | "lastUpdated" | "stationId", ExtArgs["result"]["crate"]>
  export type CrateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type CrateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type CrateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }

  export type $CratePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Crate"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      crateId: string
      classKey: string
      orderId: string
      pineappleCount: number
      maxCapacity: number
      totalWeightGrams: number
      status: string
      lastUpdated: string
      stationId: string
    }, ExtArgs["result"]["crate"]>
    composites: {}
  }

  type CrateGetPayload<S extends boolean | null | undefined | CrateDefaultArgs> = $Result.GetResult<Prisma.$CratePayload, S>

  type CrateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CrateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CrateCountAggregateInputType | true
    }

  export interface CrateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Crate'], meta: { name: 'Crate' } }
    /**
     * Find zero or one Crate that matches the filter.
     * @param {CrateFindUniqueArgs} args - Arguments to find a Crate
     * @example
     * // Get one Crate
     * const crate = await prisma.crate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CrateFindUniqueArgs>(args: SelectSubset<T, CrateFindUniqueArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Crate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CrateFindUniqueOrThrowArgs} args - Arguments to find a Crate
     * @example
     * // Get one Crate
     * const crate = await prisma.crate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CrateFindUniqueOrThrowArgs>(args: SelectSubset<T, CrateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Crate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateFindFirstArgs} args - Arguments to find a Crate
     * @example
     * // Get one Crate
     * const crate = await prisma.crate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CrateFindFirstArgs>(args?: SelectSubset<T, CrateFindFirstArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Crate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateFindFirstOrThrowArgs} args - Arguments to find a Crate
     * @example
     * // Get one Crate
     * const crate = await prisma.crate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CrateFindFirstOrThrowArgs>(args?: SelectSubset<T, CrateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Crates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Crates
     * const crates = await prisma.crate.findMany()
     * 
     * // Get first 10 Crates
     * const crates = await prisma.crate.findMany({ take: 10 })
     * 
     * // Only select the `crateId`
     * const crateWithCrateIdOnly = await prisma.crate.findMany({ select: { crateId: true } })
     * 
     */
    findMany<T extends CrateFindManyArgs>(args?: SelectSubset<T, CrateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Crate.
     * @param {CrateCreateArgs} args - Arguments to create a Crate.
     * @example
     * // Create one Crate
     * const Crate = await prisma.crate.create({
     *   data: {
     *     // ... data to create a Crate
     *   }
     * })
     * 
     */
    create<T extends CrateCreateArgs>(args: SelectSubset<T, CrateCreateArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Crates.
     * @param {CrateCreateManyArgs} args - Arguments to create many Crates.
     * @example
     * // Create many Crates
     * const crate = await prisma.crate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CrateCreateManyArgs>(args?: SelectSubset<T, CrateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Crates and returns the data saved in the database.
     * @param {CrateCreateManyAndReturnArgs} args - Arguments to create many Crates.
     * @example
     * // Create many Crates
     * const crate = await prisma.crate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Crates and only return the `crateId`
     * const crateWithCrateIdOnly = await prisma.crate.createManyAndReturn({
     *   select: { crateId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CrateCreateManyAndReturnArgs>(args?: SelectSubset<T, CrateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Crate.
     * @param {CrateDeleteArgs} args - Arguments to delete one Crate.
     * @example
     * // Delete one Crate
     * const Crate = await prisma.crate.delete({
     *   where: {
     *     // ... filter to delete one Crate
     *   }
     * })
     * 
     */
    delete<T extends CrateDeleteArgs>(args: SelectSubset<T, CrateDeleteArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Crate.
     * @param {CrateUpdateArgs} args - Arguments to update one Crate.
     * @example
     * // Update one Crate
     * const crate = await prisma.crate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CrateUpdateArgs>(args: SelectSubset<T, CrateUpdateArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Crates.
     * @param {CrateDeleteManyArgs} args - Arguments to filter Crates to delete.
     * @example
     * // Delete a few Crates
     * const { count } = await prisma.crate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CrateDeleteManyArgs>(args?: SelectSubset<T, CrateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Crates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Crates
     * const crate = await prisma.crate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CrateUpdateManyArgs>(args: SelectSubset<T, CrateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Crates and returns the data updated in the database.
     * @param {CrateUpdateManyAndReturnArgs} args - Arguments to update many Crates.
     * @example
     * // Update many Crates
     * const crate = await prisma.crate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Crates and only return the `crateId`
     * const crateWithCrateIdOnly = await prisma.crate.updateManyAndReturn({
     *   select: { crateId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CrateUpdateManyAndReturnArgs>(args: SelectSubset<T, CrateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Crate.
     * @param {CrateUpsertArgs} args - Arguments to update or create a Crate.
     * @example
     * // Update or create a Crate
     * const crate = await prisma.crate.upsert({
     *   create: {
     *     // ... data to create a Crate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Crate we want to update
     *   }
     * })
     */
    upsert<T extends CrateUpsertArgs>(args: SelectSubset<T, CrateUpsertArgs<ExtArgs>>): Prisma__CrateClient<$Result.GetResult<Prisma.$CratePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Crates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateCountArgs} args - Arguments to filter Crates to count.
     * @example
     * // Count the number of Crates
     * const count = await prisma.crate.count({
     *   where: {
     *     // ... the filter for the Crates we want to count
     *   }
     * })
    **/
    count<T extends CrateCountArgs>(
      args?: Subset<T, CrateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CrateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Crate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CrateAggregateArgs>(args: Subset<T, CrateAggregateArgs>): Prisma.PrismaPromise<GetCrateAggregateType<T>>

    /**
     * Group by Crate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CrateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CrateGroupByArgs['orderBy'] }
        : { orderBy?: CrateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CrateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCrateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Crate model
   */
  readonly fields: CrateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Crate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CrateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Crate model
   */
  interface CrateFieldRefs {
    readonly crateId: FieldRef<"Crate", 'String'>
    readonly classKey: FieldRef<"Crate", 'String'>
    readonly orderId: FieldRef<"Crate", 'String'>
    readonly pineappleCount: FieldRef<"Crate", 'Int'>
    readonly maxCapacity: FieldRef<"Crate", 'Int'>
    readonly totalWeightGrams: FieldRef<"Crate", 'Int'>
    readonly status: FieldRef<"Crate", 'String'>
    readonly lastUpdated: FieldRef<"Crate", 'String'>
    readonly stationId: FieldRef<"Crate", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Crate findUnique
   */
  export type CrateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter, which Crate to fetch.
     */
    where: CrateWhereUniqueInput
  }

  /**
   * Crate findUniqueOrThrow
   */
  export type CrateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter, which Crate to fetch.
     */
    where: CrateWhereUniqueInput
  }

  /**
   * Crate findFirst
   */
  export type CrateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter, which Crate to fetch.
     */
    where?: CrateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Crates to fetch.
     */
    orderBy?: CrateOrderByWithRelationInput | CrateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Crates.
     */
    cursor?: CrateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Crates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Crates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Crates.
     */
    distinct?: CrateScalarFieldEnum | CrateScalarFieldEnum[]
  }

  /**
   * Crate findFirstOrThrow
   */
  export type CrateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter, which Crate to fetch.
     */
    where?: CrateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Crates to fetch.
     */
    orderBy?: CrateOrderByWithRelationInput | CrateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Crates.
     */
    cursor?: CrateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Crates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Crates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Crates.
     */
    distinct?: CrateScalarFieldEnum | CrateScalarFieldEnum[]
  }

  /**
   * Crate findMany
   */
  export type CrateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter, which Crates to fetch.
     */
    where?: CrateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Crates to fetch.
     */
    orderBy?: CrateOrderByWithRelationInput | CrateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Crates.
     */
    cursor?: CrateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Crates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Crates.
     */
    skip?: number
    distinct?: CrateScalarFieldEnum | CrateScalarFieldEnum[]
  }

  /**
   * Crate create
   */
  export type CrateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * The data needed to create a Crate.
     */
    data: XOR<CrateCreateInput, CrateUncheckedCreateInput>
  }

  /**
   * Crate createMany
   */
  export type CrateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Crates.
     */
    data: CrateCreateManyInput | CrateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Crate createManyAndReturn
   */
  export type CrateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * The data used to create many Crates.
     */
    data: CrateCreateManyInput | CrateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Crate update
   */
  export type CrateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * The data needed to update a Crate.
     */
    data: XOR<CrateUpdateInput, CrateUncheckedUpdateInput>
    /**
     * Choose, which Crate to update.
     */
    where: CrateWhereUniqueInput
  }

  /**
   * Crate updateMany
   */
  export type CrateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Crates.
     */
    data: XOR<CrateUpdateManyMutationInput, CrateUncheckedUpdateManyInput>
    /**
     * Filter which Crates to update
     */
    where?: CrateWhereInput
    /**
     * Limit how many Crates to update.
     */
    limit?: number
  }

  /**
   * Crate updateManyAndReturn
   */
  export type CrateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * The data used to update Crates.
     */
    data: XOR<CrateUpdateManyMutationInput, CrateUncheckedUpdateManyInput>
    /**
     * Filter which Crates to update
     */
    where?: CrateWhereInput
    /**
     * Limit how many Crates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Crate upsert
   */
  export type CrateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * The filter to search for the Crate to update in case it exists.
     */
    where: CrateWhereUniqueInput
    /**
     * In case the Crate found by the `where` argument doesn't exist, create a new Crate with this data.
     */
    create: XOR<CrateCreateInput, CrateUncheckedCreateInput>
    /**
     * In case the Crate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CrateUpdateInput, CrateUncheckedUpdateInput>
  }

  /**
   * Crate delete
   */
  export type CrateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
    /**
     * Filter which Crate to delete.
     */
    where: CrateWhereUniqueInput
  }

  /**
   * Crate deleteMany
   */
  export type CrateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Crates to delete
     */
    where?: CrateWhereInput
    /**
     * Limit how many Crates to delete.
     */
    limit?: number
  }

  /**
   * Crate without action
   */
  export type CrateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Crate
     */
    select?: CrateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Crate
     */
    omit?: CrateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrateInclude<ExtArgs> | null
  }


  /**
   * Model ConveyorStation
   */

  export type AggregateConveyorStation = {
    _count: ConveyorStationCountAggregateOutputType | null
    _avg: ConveyorStationAvgAggregateOutputType | null
    _sum: ConveyorStationSumAggregateOutputType | null
    _min: ConveyorStationMinAggregateOutputType | null
    _max: ConveyorStationMaxAggregateOutputType | null
  }

  export type ConveyorStationAvgAggregateOutputType = {
    pineapplesProcessed: number | null
    currentWeight: number | null
  }

  export type ConveyorStationSumAggregateOutputType = {
    pineapplesProcessed: number | null
    currentWeight: number | null
  }

  export type ConveyorStationMinAggregateOutputType = {
    stationId: string | null
    name: string | null
    status: string | null
    pineapplesProcessed: number | null
    currentWeight: number | null
    currentClass: string | null
    lastEventTime: string | null
    sensorHealth: string | null
  }

  export type ConveyorStationMaxAggregateOutputType = {
    stationId: string | null
    name: string | null
    status: string | null
    pineapplesProcessed: number | null
    currentWeight: number | null
    currentClass: string | null
    lastEventTime: string | null
    sensorHealth: string | null
  }

  export type ConveyorStationCountAggregateOutputType = {
    stationId: number
    name: number
    status: number
    pineapplesProcessed: number
    currentWeight: number
    currentClass: number
    lastEventTime: number
    sensorHealth: number
    _all: number
  }


  export type ConveyorStationAvgAggregateInputType = {
    pineapplesProcessed?: true
    currentWeight?: true
  }

  export type ConveyorStationSumAggregateInputType = {
    pineapplesProcessed?: true
    currentWeight?: true
  }

  export type ConveyorStationMinAggregateInputType = {
    stationId?: true
    name?: true
    status?: true
    pineapplesProcessed?: true
    currentWeight?: true
    currentClass?: true
    lastEventTime?: true
    sensorHealth?: true
  }

  export type ConveyorStationMaxAggregateInputType = {
    stationId?: true
    name?: true
    status?: true
    pineapplesProcessed?: true
    currentWeight?: true
    currentClass?: true
    lastEventTime?: true
    sensorHealth?: true
  }

  export type ConveyorStationCountAggregateInputType = {
    stationId?: true
    name?: true
    status?: true
    pineapplesProcessed?: true
    currentWeight?: true
    currentClass?: true
    lastEventTime?: true
    sensorHealth?: true
    _all?: true
  }

  export type ConveyorStationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConveyorStation to aggregate.
     */
    where?: ConveyorStationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConveyorStations to fetch.
     */
    orderBy?: ConveyorStationOrderByWithRelationInput | ConveyorStationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConveyorStationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConveyorStations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConveyorStations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConveyorStations
    **/
    _count?: true | ConveyorStationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ConveyorStationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ConveyorStationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConveyorStationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConveyorStationMaxAggregateInputType
  }

  export type GetConveyorStationAggregateType<T extends ConveyorStationAggregateArgs> = {
        [P in keyof T & keyof AggregateConveyorStation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConveyorStation[P]>
      : GetScalarType<T[P], AggregateConveyorStation[P]>
  }




  export type ConveyorStationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConveyorStationWhereInput
    orderBy?: ConveyorStationOrderByWithAggregationInput | ConveyorStationOrderByWithAggregationInput[]
    by: ConveyorStationScalarFieldEnum[] | ConveyorStationScalarFieldEnum
    having?: ConveyorStationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConveyorStationCountAggregateInputType | true
    _avg?: ConveyorStationAvgAggregateInputType
    _sum?: ConveyorStationSumAggregateInputType
    _min?: ConveyorStationMinAggregateInputType
    _max?: ConveyorStationMaxAggregateInputType
  }

  export type ConveyorStationGroupByOutputType = {
    stationId: string
    name: string
    status: string
    pineapplesProcessed: number
    currentWeight: number | null
    currentClass: string | null
    lastEventTime: string
    sensorHealth: string
    _count: ConveyorStationCountAggregateOutputType | null
    _avg: ConveyorStationAvgAggregateOutputType | null
    _sum: ConveyorStationSumAggregateOutputType | null
    _min: ConveyorStationMinAggregateOutputType | null
    _max: ConveyorStationMaxAggregateOutputType | null
  }

  type GetConveyorStationGroupByPayload<T extends ConveyorStationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConveyorStationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConveyorStationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConveyorStationGroupByOutputType[P]>
            : GetScalarType<T[P], ConveyorStationGroupByOutputType[P]>
        }
      >
    >


  export type ConveyorStationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    stationId?: boolean
    name?: boolean
    status?: boolean
    pineapplesProcessed?: boolean
    currentWeight?: boolean
    currentClass?: boolean
    lastEventTime?: boolean
    sensorHealth?: boolean
  }, ExtArgs["result"]["conveyorStation"]>

  export type ConveyorStationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    stationId?: boolean
    name?: boolean
    status?: boolean
    pineapplesProcessed?: boolean
    currentWeight?: boolean
    currentClass?: boolean
    lastEventTime?: boolean
    sensorHealth?: boolean
  }, ExtArgs["result"]["conveyorStation"]>

  export type ConveyorStationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    stationId?: boolean
    name?: boolean
    status?: boolean
    pineapplesProcessed?: boolean
    currentWeight?: boolean
    currentClass?: boolean
    lastEventTime?: boolean
    sensorHealth?: boolean
  }, ExtArgs["result"]["conveyorStation"]>

  export type ConveyorStationSelectScalar = {
    stationId?: boolean
    name?: boolean
    status?: boolean
    pineapplesProcessed?: boolean
    currentWeight?: boolean
    currentClass?: boolean
    lastEventTime?: boolean
    sensorHealth?: boolean
  }

  export type ConveyorStationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"stationId" | "name" | "status" | "pineapplesProcessed" | "currentWeight" | "currentClass" | "lastEventTime" | "sensorHealth", ExtArgs["result"]["conveyorStation"]>

  export type $ConveyorStationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConveyorStation"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      stationId: string
      name: string
      status: string
      pineapplesProcessed: number
      currentWeight: number | null
      currentClass: string | null
      lastEventTime: string
      sensorHealth: string
    }, ExtArgs["result"]["conveyorStation"]>
    composites: {}
  }

  type ConveyorStationGetPayload<S extends boolean | null | undefined | ConveyorStationDefaultArgs> = $Result.GetResult<Prisma.$ConveyorStationPayload, S>

  type ConveyorStationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConveyorStationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConveyorStationCountAggregateInputType | true
    }

  export interface ConveyorStationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConveyorStation'], meta: { name: 'ConveyorStation' } }
    /**
     * Find zero or one ConveyorStation that matches the filter.
     * @param {ConveyorStationFindUniqueArgs} args - Arguments to find a ConveyorStation
     * @example
     * // Get one ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConveyorStationFindUniqueArgs>(args: SelectSubset<T, ConveyorStationFindUniqueArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConveyorStation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConveyorStationFindUniqueOrThrowArgs} args - Arguments to find a ConveyorStation
     * @example
     * // Get one ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConveyorStationFindUniqueOrThrowArgs>(args: SelectSubset<T, ConveyorStationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConveyorStation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationFindFirstArgs} args - Arguments to find a ConveyorStation
     * @example
     * // Get one ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConveyorStationFindFirstArgs>(args?: SelectSubset<T, ConveyorStationFindFirstArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConveyorStation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationFindFirstOrThrowArgs} args - Arguments to find a ConveyorStation
     * @example
     * // Get one ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConveyorStationFindFirstOrThrowArgs>(args?: SelectSubset<T, ConveyorStationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConveyorStations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConveyorStations
     * const conveyorStations = await prisma.conveyorStation.findMany()
     * 
     * // Get first 10 ConveyorStations
     * const conveyorStations = await prisma.conveyorStation.findMany({ take: 10 })
     * 
     * // Only select the `stationId`
     * const conveyorStationWithStationIdOnly = await prisma.conveyorStation.findMany({ select: { stationId: true } })
     * 
     */
    findMany<T extends ConveyorStationFindManyArgs>(args?: SelectSubset<T, ConveyorStationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConveyorStation.
     * @param {ConveyorStationCreateArgs} args - Arguments to create a ConveyorStation.
     * @example
     * // Create one ConveyorStation
     * const ConveyorStation = await prisma.conveyorStation.create({
     *   data: {
     *     // ... data to create a ConveyorStation
     *   }
     * })
     * 
     */
    create<T extends ConveyorStationCreateArgs>(args: SelectSubset<T, ConveyorStationCreateArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConveyorStations.
     * @param {ConveyorStationCreateManyArgs} args - Arguments to create many ConveyorStations.
     * @example
     * // Create many ConveyorStations
     * const conveyorStation = await prisma.conveyorStation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConveyorStationCreateManyArgs>(args?: SelectSubset<T, ConveyorStationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConveyorStations and returns the data saved in the database.
     * @param {ConveyorStationCreateManyAndReturnArgs} args - Arguments to create many ConveyorStations.
     * @example
     * // Create many ConveyorStations
     * const conveyorStation = await prisma.conveyorStation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConveyorStations and only return the `stationId`
     * const conveyorStationWithStationIdOnly = await prisma.conveyorStation.createManyAndReturn({
     *   select: { stationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConveyorStationCreateManyAndReturnArgs>(args?: SelectSubset<T, ConveyorStationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConveyorStation.
     * @param {ConveyorStationDeleteArgs} args - Arguments to delete one ConveyorStation.
     * @example
     * // Delete one ConveyorStation
     * const ConveyorStation = await prisma.conveyorStation.delete({
     *   where: {
     *     // ... filter to delete one ConveyorStation
     *   }
     * })
     * 
     */
    delete<T extends ConveyorStationDeleteArgs>(args: SelectSubset<T, ConveyorStationDeleteArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConveyorStation.
     * @param {ConveyorStationUpdateArgs} args - Arguments to update one ConveyorStation.
     * @example
     * // Update one ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConveyorStationUpdateArgs>(args: SelectSubset<T, ConveyorStationUpdateArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConveyorStations.
     * @param {ConveyorStationDeleteManyArgs} args - Arguments to filter ConveyorStations to delete.
     * @example
     * // Delete a few ConveyorStations
     * const { count } = await prisma.conveyorStation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConveyorStationDeleteManyArgs>(args?: SelectSubset<T, ConveyorStationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConveyorStations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConveyorStations
     * const conveyorStation = await prisma.conveyorStation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConveyorStationUpdateManyArgs>(args: SelectSubset<T, ConveyorStationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConveyorStations and returns the data updated in the database.
     * @param {ConveyorStationUpdateManyAndReturnArgs} args - Arguments to update many ConveyorStations.
     * @example
     * // Update many ConveyorStations
     * const conveyorStation = await prisma.conveyorStation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ConveyorStations and only return the `stationId`
     * const conveyorStationWithStationIdOnly = await prisma.conveyorStation.updateManyAndReturn({
     *   select: { stationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ConveyorStationUpdateManyAndReturnArgs>(args: SelectSubset<T, ConveyorStationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConveyorStation.
     * @param {ConveyorStationUpsertArgs} args - Arguments to update or create a ConveyorStation.
     * @example
     * // Update or create a ConveyorStation
     * const conveyorStation = await prisma.conveyorStation.upsert({
     *   create: {
     *     // ... data to create a ConveyorStation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConveyorStation we want to update
     *   }
     * })
     */
    upsert<T extends ConveyorStationUpsertArgs>(args: SelectSubset<T, ConveyorStationUpsertArgs<ExtArgs>>): Prisma__ConveyorStationClient<$Result.GetResult<Prisma.$ConveyorStationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConveyorStations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationCountArgs} args - Arguments to filter ConveyorStations to count.
     * @example
     * // Count the number of ConveyorStations
     * const count = await prisma.conveyorStation.count({
     *   where: {
     *     // ... the filter for the ConveyorStations we want to count
     *   }
     * })
    **/
    count<T extends ConveyorStationCountArgs>(
      args?: Subset<T, ConveyorStationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConveyorStationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConveyorStation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConveyorStationAggregateArgs>(args: Subset<T, ConveyorStationAggregateArgs>): Prisma.PrismaPromise<GetConveyorStationAggregateType<T>>

    /**
     * Group by ConveyorStation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConveyorStationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConveyorStationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConveyorStationGroupByArgs['orderBy'] }
        : { orderBy?: ConveyorStationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConveyorStationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConveyorStationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConveyorStation model
   */
  readonly fields: ConveyorStationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConveyorStation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConveyorStationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ConveyorStation model
   */
  interface ConveyorStationFieldRefs {
    readonly stationId: FieldRef<"ConveyorStation", 'String'>
    readonly name: FieldRef<"ConveyorStation", 'String'>
    readonly status: FieldRef<"ConveyorStation", 'String'>
    readonly pineapplesProcessed: FieldRef<"ConveyorStation", 'Int'>
    readonly currentWeight: FieldRef<"ConveyorStation", 'Int'>
    readonly currentClass: FieldRef<"ConveyorStation", 'String'>
    readonly lastEventTime: FieldRef<"ConveyorStation", 'String'>
    readonly sensorHealth: FieldRef<"ConveyorStation", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ConveyorStation findUnique
   */
  export type ConveyorStationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter, which ConveyorStation to fetch.
     */
    where: ConveyorStationWhereUniqueInput
  }

  /**
   * ConveyorStation findUniqueOrThrow
   */
  export type ConveyorStationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter, which ConveyorStation to fetch.
     */
    where: ConveyorStationWhereUniqueInput
  }

  /**
   * ConveyorStation findFirst
   */
  export type ConveyorStationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter, which ConveyorStation to fetch.
     */
    where?: ConveyorStationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConveyorStations to fetch.
     */
    orderBy?: ConveyorStationOrderByWithRelationInput | ConveyorStationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConveyorStations.
     */
    cursor?: ConveyorStationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConveyorStations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConveyorStations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConveyorStations.
     */
    distinct?: ConveyorStationScalarFieldEnum | ConveyorStationScalarFieldEnum[]
  }

  /**
   * ConveyorStation findFirstOrThrow
   */
  export type ConveyorStationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter, which ConveyorStation to fetch.
     */
    where?: ConveyorStationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConveyorStations to fetch.
     */
    orderBy?: ConveyorStationOrderByWithRelationInput | ConveyorStationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConveyorStations.
     */
    cursor?: ConveyorStationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConveyorStations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConveyorStations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConveyorStations.
     */
    distinct?: ConveyorStationScalarFieldEnum | ConveyorStationScalarFieldEnum[]
  }

  /**
   * ConveyorStation findMany
   */
  export type ConveyorStationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter, which ConveyorStations to fetch.
     */
    where?: ConveyorStationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConveyorStations to fetch.
     */
    orderBy?: ConveyorStationOrderByWithRelationInput | ConveyorStationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConveyorStations.
     */
    cursor?: ConveyorStationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConveyorStations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConveyorStations.
     */
    skip?: number
    distinct?: ConveyorStationScalarFieldEnum | ConveyorStationScalarFieldEnum[]
  }

  /**
   * ConveyorStation create
   */
  export type ConveyorStationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * The data needed to create a ConveyorStation.
     */
    data: XOR<ConveyorStationCreateInput, ConveyorStationUncheckedCreateInput>
  }

  /**
   * ConveyorStation createMany
   */
  export type ConveyorStationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConveyorStations.
     */
    data: ConveyorStationCreateManyInput | ConveyorStationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConveyorStation createManyAndReturn
   */
  export type ConveyorStationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * The data used to create many ConveyorStations.
     */
    data: ConveyorStationCreateManyInput | ConveyorStationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConveyorStation update
   */
  export type ConveyorStationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * The data needed to update a ConveyorStation.
     */
    data: XOR<ConveyorStationUpdateInput, ConveyorStationUncheckedUpdateInput>
    /**
     * Choose, which ConveyorStation to update.
     */
    where: ConveyorStationWhereUniqueInput
  }

  /**
   * ConveyorStation updateMany
   */
  export type ConveyorStationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConveyorStations.
     */
    data: XOR<ConveyorStationUpdateManyMutationInput, ConveyorStationUncheckedUpdateManyInput>
    /**
     * Filter which ConveyorStations to update
     */
    where?: ConveyorStationWhereInput
    /**
     * Limit how many ConveyorStations to update.
     */
    limit?: number
  }

  /**
   * ConveyorStation updateManyAndReturn
   */
  export type ConveyorStationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * The data used to update ConveyorStations.
     */
    data: XOR<ConveyorStationUpdateManyMutationInput, ConveyorStationUncheckedUpdateManyInput>
    /**
     * Filter which ConveyorStations to update
     */
    where?: ConveyorStationWhereInput
    /**
     * Limit how many ConveyorStations to update.
     */
    limit?: number
  }

  /**
   * ConveyorStation upsert
   */
  export type ConveyorStationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * The filter to search for the ConveyorStation to update in case it exists.
     */
    where: ConveyorStationWhereUniqueInput
    /**
     * In case the ConveyorStation found by the `where` argument doesn't exist, create a new ConveyorStation with this data.
     */
    create: XOR<ConveyorStationCreateInput, ConveyorStationUncheckedCreateInput>
    /**
     * In case the ConveyorStation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConveyorStationUpdateInput, ConveyorStationUncheckedUpdateInput>
  }

  /**
   * ConveyorStation delete
   */
  export type ConveyorStationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
    /**
     * Filter which ConveyorStation to delete.
     */
    where: ConveyorStationWhereUniqueInput
  }

  /**
   * ConveyorStation deleteMany
   */
  export type ConveyorStationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConveyorStations to delete
     */
    where?: ConveyorStationWhereInput
    /**
     * Limit how many ConveyorStations to delete.
     */
    limit?: number
  }

  /**
   * ConveyorStation without action
   */
  export type ConveyorStationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConveyorStation
     */
    select?: ConveyorStationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConveyorStation
     */
    omit?: ConveyorStationOmit<ExtArgs> | null
  }


  /**
   * Model WeightClass
   */

  export type AggregateWeightClass = {
    _count: WeightClassCountAggregateOutputType | null
    _avg: WeightClassAvgAggregateOutputType | null
    _sum: WeightClassSumAggregateOutputType | null
    _min: WeightClassMinAggregateOutputType | null
    _max: WeightClassMaxAggregateOutputType | null
  }

  export type WeightClassAvgAggregateOutputType = {
    id: number | null
    minWeight: number | null
    maxWeight: number | null
  }

  export type WeightClassSumAggregateOutputType = {
    id: number | null
    minWeight: number | null
    maxWeight: number | null
  }

  export type WeightClassMinAggregateOutputType = {
    id: number | null
    name: string | null
    minWeight: number | null
    maxWeight: number | null
  }

  export type WeightClassMaxAggregateOutputType = {
    id: number | null
    name: string | null
    minWeight: number | null
    maxWeight: number | null
  }

  export type WeightClassCountAggregateOutputType = {
    id: number
    name: number
    minWeight: number
    maxWeight: number
    _all: number
  }


  export type WeightClassAvgAggregateInputType = {
    id?: true
    minWeight?: true
    maxWeight?: true
  }

  export type WeightClassSumAggregateInputType = {
    id?: true
    minWeight?: true
    maxWeight?: true
  }

  export type WeightClassMinAggregateInputType = {
    id?: true
    name?: true
    minWeight?: true
    maxWeight?: true
  }

  export type WeightClassMaxAggregateInputType = {
    id?: true
    name?: true
    minWeight?: true
    maxWeight?: true
  }

  export type WeightClassCountAggregateInputType = {
    id?: true
    name?: true
    minWeight?: true
    maxWeight?: true
    _all?: true
  }

  export type WeightClassAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeightClass to aggregate.
     */
    where?: WeightClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeightClasses to fetch.
     */
    orderBy?: WeightClassOrderByWithRelationInput | WeightClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WeightClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeightClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeightClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WeightClasses
    **/
    _count?: true | WeightClassCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WeightClassAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WeightClassSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WeightClassMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WeightClassMaxAggregateInputType
  }

  export type GetWeightClassAggregateType<T extends WeightClassAggregateArgs> = {
        [P in keyof T & keyof AggregateWeightClass]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWeightClass[P]>
      : GetScalarType<T[P], AggregateWeightClass[P]>
  }




  export type WeightClassGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WeightClassWhereInput
    orderBy?: WeightClassOrderByWithAggregationInput | WeightClassOrderByWithAggregationInput[]
    by: WeightClassScalarFieldEnum[] | WeightClassScalarFieldEnum
    having?: WeightClassScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WeightClassCountAggregateInputType | true
    _avg?: WeightClassAvgAggregateInputType
    _sum?: WeightClassSumAggregateInputType
    _min?: WeightClassMinAggregateInputType
    _max?: WeightClassMaxAggregateInputType
  }

  export type WeightClassGroupByOutputType = {
    id: number
    name: string
    minWeight: number
    maxWeight: number
    _count: WeightClassCountAggregateOutputType | null
    _avg: WeightClassAvgAggregateOutputType | null
    _sum: WeightClassSumAggregateOutputType | null
    _min: WeightClassMinAggregateOutputType | null
    _max: WeightClassMaxAggregateOutputType | null
  }

  type GetWeightClassGroupByPayload<T extends WeightClassGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WeightClassGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WeightClassGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WeightClassGroupByOutputType[P]>
            : GetScalarType<T[P], WeightClassGroupByOutputType[P]>
        }
      >
    >


  export type WeightClassSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    minWeight?: boolean
    maxWeight?: boolean
  }, ExtArgs["result"]["weightClass"]>

  export type WeightClassSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    minWeight?: boolean
    maxWeight?: boolean
  }, ExtArgs["result"]["weightClass"]>

  export type WeightClassSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    minWeight?: boolean
    maxWeight?: boolean
  }, ExtArgs["result"]["weightClass"]>

  export type WeightClassSelectScalar = {
    id?: boolean
    name?: boolean
    minWeight?: boolean
    maxWeight?: boolean
  }

  export type WeightClassOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "minWeight" | "maxWeight", ExtArgs["result"]["weightClass"]>

  export type $WeightClassPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WeightClass"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      minWeight: number
      maxWeight: number
    }, ExtArgs["result"]["weightClass"]>
    composites: {}
  }

  type WeightClassGetPayload<S extends boolean | null | undefined | WeightClassDefaultArgs> = $Result.GetResult<Prisma.$WeightClassPayload, S>

  type WeightClassCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WeightClassFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WeightClassCountAggregateInputType | true
    }

  export interface WeightClassDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WeightClass'], meta: { name: 'WeightClass' } }
    /**
     * Find zero or one WeightClass that matches the filter.
     * @param {WeightClassFindUniqueArgs} args - Arguments to find a WeightClass
     * @example
     * // Get one WeightClass
     * const weightClass = await prisma.weightClass.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WeightClassFindUniqueArgs>(args: SelectSubset<T, WeightClassFindUniqueArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WeightClass that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WeightClassFindUniqueOrThrowArgs} args - Arguments to find a WeightClass
     * @example
     * // Get one WeightClass
     * const weightClass = await prisma.weightClass.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WeightClassFindUniqueOrThrowArgs>(args: SelectSubset<T, WeightClassFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeightClass that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassFindFirstArgs} args - Arguments to find a WeightClass
     * @example
     * // Get one WeightClass
     * const weightClass = await prisma.weightClass.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WeightClassFindFirstArgs>(args?: SelectSubset<T, WeightClassFindFirstArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeightClass that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassFindFirstOrThrowArgs} args - Arguments to find a WeightClass
     * @example
     * // Get one WeightClass
     * const weightClass = await prisma.weightClass.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WeightClassFindFirstOrThrowArgs>(args?: SelectSubset<T, WeightClassFindFirstOrThrowArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WeightClasses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WeightClasses
     * const weightClasses = await prisma.weightClass.findMany()
     * 
     * // Get first 10 WeightClasses
     * const weightClasses = await prisma.weightClass.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const weightClassWithIdOnly = await prisma.weightClass.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WeightClassFindManyArgs>(args?: SelectSubset<T, WeightClassFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WeightClass.
     * @param {WeightClassCreateArgs} args - Arguments to create a WeightClass.
     * @example
     * // Create one WeightClass
     * const WeightClass = await prisma.weightClass.create({
     *   data: {
     *     // ... data to create a WeightClass
     *   }
     * })
     * 
     */
    create<T extends WeightClassCreateArgs>(args: SelectSubset<T, WeightClassCreateArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WeightClasses.
     * @param {WeightClassCreateManyArgs} args - Arguments to create many WeightClasses.
     * @example
     * // Create many WeightClasses
     * const weightClass = await prisma.weightClass.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WeightClassCreateManyArgs>(args?: SelectSubset<T, WeightClassCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WeightClasses and returns the data saved in the database.
     * @param {WeightClassCreateManyAndReturnArgs} args - Arguments to create many WeightClasses.
     * @example
     * // Create many WeightClasses
     * const weightClass = await prisma.weightClass.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WeightClasses and only return the `id`
     * const weightClassWithIdOnly = await prisma.weightClass.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WeightClassCreateManyAndReturnArgs>(args?: SelectSubset<T, WeightClassCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WeightClass.
     * @param {WeightClassDeleteArgs} args - Arguments to delete one WeightClass.
     * @example
     * // Delete one WeightClass
     * const WeightClass = await prisma.weightClass.delete({
     *   where: {
     *     // ... filter to delete one WeightClass
     *   }
     * })
     * 
     */
    delete<T extends WeightClassDeleteArgs>(args: SelectSubset<T, WeightClassDeleteArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WeightClass.
     * @param {WeightClassUpdateArgs} args - Arguments to update one WeightClass.
     * @example
     * // Update one WeightClass
     * const weightClass = await prisma.weightClass.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WeightClassUpdateArgs>(args: SelectSubset<T, WeightClassUpdateArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WeightClasses.
     * @param {WeightClassDeleteManyArgs} args - Arguments to filter WeightClasses to delete.
     * @example
     * // Delete a few WeightClasses
     * const { count } = await prisma.weightClass.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WeightClassDeleteManyArgs>(args?: SelectSubset<T, WeightClassDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeightClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WeightClasses
     * const weightClass = await prisma.weightClass.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WeightClassUpdateManyArgs>(args: SelectSubset<T, WeightClassUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeightClasses and returns the data updated in the database.
     * @param {WeightClassUpdateManyAndReturnArgs} args - Arguments to update many WeightClasses.
     * @example
     * // Update many WeightClasses
     * const weightClass = await prisma.weightClass.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WeightClasses and only return the `id`
     * const weightClassWithIdOnly = await prisma.weightClass.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WeightClassUpdateManyAndReturnArgs>(args: SelectSubset<T, WeightClassUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WeightClass.
     * @param {WeightClassUpsertArgs} args - Arguments to update or create a WeightClass.
     * @example
     * // Update or create a WeightClass
     * const weightClass = await prisma.weightClass.upsert({
     *   create: {
     *     // ... data to create a WeightClass
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WeightClass we want to update
     *   }
     * })
     */
    upsert<T extends WeightClassUpsertArgs>(args: SelectSubset<T, WeightClassUpsertArgs<ExtArgs>>): Prisma__WeightClassClient<$Result.GetResult<Prisma.$WeightClassPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WeightClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassCountArgs} args - Arguments to filter WeightClasses to count.
     * @example
     * // Count the number of WeightClasses
     * const count = await prisma.weightClass.count({
     *   where: {
     *     // ... the filter for the WeightClasses we want to count
     *   }
     * })
    **/
    count<T extends WeightClassCountArgs>(
      args?: Subset<T, WeightClassCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WeightClassCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WeightClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WeightClassAggregateArgs>(args: Subset<T, WeightClassAggregateArgs>): Prisma.PrismaPromise<GetWeightClassAggregateType<T>>

    /**
     * Group by WeightClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeightClassGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WeightClassGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WeightClassGroupByArgs['orderBy'] }
        : { orderBy?: WeightClassGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WeightClassGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWeightClassGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WeightClass model
   */
  readonly fields: WeightClassFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WeightClass.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WeightClassClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WeightClass model
   */
  interface WeightClassFieldRefs {
    readonly id: FieldRef<"WeightClass", 'Int'>
    readonly name: FieldRef<"WeightClass", 'String'>
    readonly minWeight: FieldRef<"WeightClass", 'Int'>
    readonly maxWeight: FieldRef<"WeightClass", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * WeightClass findUnique
   */
  export type WeightClassFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter, which WeightClass to fetch.
     */
    where: WeightClassWhereUniqueInput
  }

  /**
   * WeightClass findUniqueOrThrow
   */
  export type WeightClassFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter, which WeightClass to fetch.
     */
    where: WeightClassWhereUniqueInput
  }

  /**
   * WeightClass findFirst
   */
  export type WeightClassFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter, which WeightClass to fetch.
     */
    where?: WeightClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeightClasses to fetch.
     */
    orderBy?: WeightClassOrderByWithRelationInput | WeightClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeightClasses.
     */
    cursor?: WeightClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeightClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeightClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeightClasses.
     */
    distinct?: WeightClassScalarFieldEnum | WeightClassScalarFieldEnum[]
  }

  /**
   * WeightClass findFirstOrThrow
   */
  export type WeightClassFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter, which WeightClass to fetch.
     */
    where?: WeightClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeightClasses to fetch.
     */
    orderBy?: WeightClassOrderByWithRelationInput | WeightClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeightClasses.
     */
    cursor?: WeightClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeightClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeightClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeightClasses.
     */
    distinct?: WeightClassScalarFieldEnum | WeightClassScalarFieldEnum[]
  }

  /**
   * WeightClass findMany
   */
  export type WeightClassFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter, which WeightClasses to fetch.
     */
    where?: WeightClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeightClasses to fetch.
     */
    orderBy?: WeightClassOrderByWithRelationInput | WeightClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WeightClasses.
     */
    cursor?: WeightClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeightClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeightClasses.
     */
    skip?: number
    distinct?: WeightClassScalarFieldEnum | WeightClassScalarFieldEnum[]
  }

  /**
   * WeightClass create
   */
  export type WeightClassCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * The data needed to create a WeightClass.
     */
    data: XOR<WeightClassCreateInput, WeightClassUncheckedCreateInput>
  }

  /**
   * WeightClass createMany
   */
  export type WeightClassCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WeightClasses.
     */
    data: WeightClassCreateManyInput | WeightClassCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WeightClass createManyAndReturn
   */
  export type WeightClassCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * The data used to create many WeightClasses.
     */
    data: WeightClassCreateManyInput | WeightClassCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WeightClass update
   */
  export type WeightClassUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * The data needed to update a WeightClass.
     */
    data: XOR<WeightClassUpdateInput, WeightClassUncheckedUpdateInput>
    /**
     * Choose, which WeightClass to update.
     */
    where: WeightClassWhereUniqueInput
  }

  /**
   * WeightClass updateMany
   */
  export type WeightClassUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WeightClasses.
     */
    data: XOR<WeightClassUpdateManyMutationInput, WeightClassUncheckedUpdateManyInput>
    /**
     * Filter which WeightClasses to update
     */
    where?: WeightClassWhereInput
    /**
     * Limit how many WeightClasses to update.
     */
    limit?: number
  }

  /**
   * WeightClass updateManyAndReturn
   */
  export type WeightClassUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * The data used to update WeightClasses.
     */
    data: XOR<WeightClassUpdateManyMutationInput, WeightClassUncheckedUpdateManyInput>
    /**
     * Filter which WeightClasses to update
     */
    where?: WeightClassWhereInput
    /**
     * Limit how many WeightClasses to update.
     */
    limit?: number
  }

  /**
   * WeightClass upsert
   */
  export type WeightClassUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * The filter to search for the WeightClass to update in case it exists.
     */
    where: WeightClassWhereUniqueInput
    /**
     * In case the WeightClass found by the `where` argument doesn't exist, create a new WeightClass with this data.
     */
    create: XOR<WeightClassCreateInput, WeightClassUncheckedCreateInput>
    /**
     * In case the WeightClass was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WeightClassUpdateInput, WeightClassUncheckedUpdateInput>
  }

  /**
   * WeightClass delete
   */
  export type WeightClassDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
    /**
     * Filter which WeightClass to delete.
     */
    where: WeightClassWhereUniqueInput
  }

  /**
   * WeightClass deleteMany
   */
  export type WeightClassDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeightClasses to delete
     */
    where?: WeightClassWhereInput
    /**
     * Limit how many WeightClasses to delete.
     */
    limit?: number
  }

  /**
   * WeightClass without action
   */
  export type WeightClassDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeightClass
     */
    select?: WeightClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeightClass
     */
    omit?: WeightClassOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const OrderScalarFieldEnum: {
    id: 'id',
    company: 'company',
    classKey: 'classKey',
    qtyProcessed: 'qtyProcessed',
    qtyTarget: 'qtyTarget',
    dueLabel: 'dueLabel',
    status: 'status',
    urgent: 'urgent',
    title: 'title',
    startedLabel: 'startedLabel',
    createdAt: 'createdAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const DeviceScalarFieldEnum: {
    id: 'id',
    classKey: 'classKey',
    grams: 'grams',
    timestamp: 'timestamp'
  };

  export type DeviceScalarFieldEnum = (typeof DeviceScalarFieldEnum)[keyof typeof DeviceScalarFieldEnum]


  export const SystemLogScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    source: 'source',
    classKey: 'classKey',
    payload: 'payload',
    status: 'status'
  };

  export type SystemLogScalarFieldEnum = (typeof SystemLogScalarFieldEnum)[keyof typeof SystemLogScalarFieldEnum]


  export const ProcessingLogScalarFieldEnum: {
    id: 'id',
    classIndexId: 'classIndexId',
    classKey: 'classKey',
    measuredWeight: 'measuredWeight',
    weightRange: 'weightRange',
    assignedCrate: 'assignedCrate',
    crateId: 'crateId',
    timestamp: 'timestamp',
    conveyorStation: 'conveyorStation',
    sensorStatus: 'sensorStatus',
    processingStatus: 'processingStatus'
  };

  export type ProcessingLogScalarFieldEnum = (typeof ProcessingLogScalarFieldEnum)[keyof typeof ProcessingLogScalarFieldEnum]


  export const CrateScalarFieldEnum: {
    crateId: 'crateId',
    classKey: 'classKey',
    orderId: 'orderId',
    pineappleCount: 'pineappleCount',
    maxCapacity: 'maxCapacity',
    totalWeightGrams: 'totalWeightGrams',
    status: 'status',
    lastUpdated: 'lastUpdated',
    stationId: 'stationId'
  };

  export type CrateScalarFieldEnum = (typeof CrateScalarFieldEnum)[keyof typeof CrateScalarFieldEnum]


  export const ConveyorStationScalarFieldEnum: {
    stationId: 'stationId',
    name: 'name',
    status: 'status',
    pineapplesProcessed: 'pineapplesProcessed',
    currentWeight: 'currentWeight',
    currentClass: 'currentClass',
    lastEventTime: 'lastEventTime',
    sensorHealth: 'sensorHealth'
  };

  export type ConveyorStationScalarFieldEnum = (typeof ConveyorStationScalarFieldEnum)[keyof typeof ConveyorStationScalarFieldEnum]


  export const WeightClassScalarFieldEnum: {
    id: 'id',
    name: 'name',
    minWeight: 'minWeight',
    maxWeight: 'maxWeight'
  };

  export type WeightClassScalarFieldEnum = (typeof WeightClassScalarFieldEnum)[keyof typeof WeightClassScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: StringFilter<"Order"> | string
    company?: StringFilter<"Order"> | string
    classKey?: StringFilter<"Order"> | string
    qtyProcessed?: IntFilter<"Order"> | number
    qtyTarget?: IntFilter<"Order"> | number
    dueLabel?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    urgent?: BoolFilter<"Order"> | boolean
    title?: StringNullableFilter<"Order"> | string | null
    startedLabel?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    crates?: CrateListRelationFilter
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    company?: SortOrder
    classKey?: SortOrder
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
    dueLabel?: SortOrder
    status?: SortOrder
    urgent?: SortOrder
    title?: SortOrderInput | SortOrder
    startedLabel?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    crates?: CrateOrderByRelationAggregateInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    company?: StringFilter<"Order"> | string
    classKey?: StringFilter<"Order"> | string
    qtyProcessed?: IntFilter<"Order"> | number
    qtyTarget?: IntFilter<"Order"> | number
    dueLabel?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    urgent?: BoolFilter<"Order"> | boolean
    title?: StringNullableFilter<"Order"> | string | null
    startedLabel?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    crates?: CrateListRelationFilter
  }, "id">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    company?: SortOrder
    classKey?: SortOrder
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
    dueLabel?: SortOrder
    status?: SortOrder
    urgent?: SortOrder
    title?: SortOrderInput | SortOrder
    startedLabel?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Order"> | string
    company?: StringWithAggregatesFilter<"Order"> | string
    classKey?: StringWithAggregatesFilter<"Order"> | string
    qtyProcessed?: IntWithAggregatesFilter<"Order"> | number
    qtyTarget?: IntWithAggregatesFilter<"Order"> | number
    dueLabel?: StringWithAggregatesFilter<"Order"> | string
    status?: StringWithAggregatesFilter<"Order"> | string
    urgent?: BoolWithAggregatesFilter<"Order"> | boolean
    title?: StringNullableWithAggregatesFilter<"Order"> | string | null
    startedLabel?: StringNullableWithAggregatesFilter<"Order"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type DeviceWhereInput = {
    AND?: DeviceWhereInput | DeviceWhereInput[]
    OR?: DeviceWhereInput[]
    NOT?: DeviceWhereInput | DeviceWhereInput[]
    id?: StringFilter<"Device"> | string
    classKey?: StringFilter<"Device"> | string
    grams?: IntFilter<"Device"> | number
    timestamp?: StringFilter<"Device"> | string
  }

  export type DeviceOrderByWithRelationInput = {
    id?: SortOrder
    classKey?: SortOrder
    grams?: SortOrder
    timestamp?: SortOrder
  }

  export type DeviceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DeviceWhereInput | DeviceWhereInput[]
    OR?: DeviceWhereInput[]
    NOT?: DeviceWhereInput | DeviceWhereInput[]
    classKey?: StringFilter<"Device"> | string
    grams?: IntFilter<"Device"> | number
    timestamp?: StringFilter<"Device"> | string
  }, "id">

  export type DeviceOrderByWithAggregationInput = {
    id?: SortOrder
    classKey?: SortOrder
    grams?: SortOrder
    timestamp?: SortOrder
    _count?: DeviceCountOrderByAggregateInput
    _avg?: DeviceAvgOrderByAggregateInput
    _max?: DeviceMaxOrderByAggregateInput
    _min?: DeviceMinOrderByAggregateInput
    _sum?: DeviceSumOrderByAggregateInput
  }

  export type DeviceScalarWhereWithAggregatesInput = {
    AND?: DeviceScalarWhereWithAggregatesInput | DeviceScalarWhereWithAggregatesInput[]
    OR?: DeviceScalarWhereWithAggregatesInput[]
    NOT?: DeviceScalarWhereWithAggregatesInput | DeviceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Device"> | string
    classKey?: StringWithAggregatesFilter<"Device"> | string
    grams?: IntWithAggregatesFilter<"Device"> | number
    timestamp?: StringWithAggregatesFilter<"Device"> | string
  }

  export type SystemLogWhereInput = {
    AND?: SystemLogWhereInput | SystemLogWhereInput[]
    OR?: SystemLogWhereInput[]
    NOT?: SystemLogWhereInput | SystemLogWhereInput[]
    id?: BigIntFilter<"SystemLog"> | bigint | number
    timestamp?: StringFilter<"SystemLog"> | string
    source?: StringFilter<"SystemLog"> | string
    classKey?: StringFilter<"SystemLog"> | string
    payload?: StringFilter<"SystemLog"> | string
    status?: StringFilter<"SystemLog"> | string
  }

  export type SystemLogOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    source?: SortOrder
    classKey?: SortOrder
    payload?: SortOrder
    status?: SortOrder
  }

  export type SystemLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: SystemLogWhereInput | SystemLogWhereInput[]
    OR?: SystemLogWhereInput[]
    NOT?: SystemLogWhereInput | SystemLogWhereInput[]
    timestamp?: StringFilter<"SystemLog"> | string
    source?: StringFilter<"SystemLog"> | string
    classKey?: StringFilter<"SystemLog"> | string
    payload?: StringFilter<"SystemLog"> | string
    status?: StringFilter<"SystemLog"> | string
  }, "id">

  export type SystemLogOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    source?: SortOrder
    classKey?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    _count?: SystemLogCountOrderByAggregateInput
    _avg?: SystemLogAvgOrderByAggregateInput
    _max?: SystemLogMaxOrderByAggregateInput
    _min?: SystemLogMinOrderByAggregateInput
    _sum?: SystemLogSumOrderByAggregateInput
  }

  export type SystemLogScalarWhereWithAggregatesInput = {
    AND?: SystemLogScalarWhereWithAggregatesInput | SystemLogScalarWhereWithAggregatesInput[]
    OR?: SystemLogScalarWhereWithAggregatesInput[]
    NOT?: SystemLogScalarWhereWithAggregatesInput | SystemLogScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"SystemLog"> | bigint | number
    timestamp?: StringWithAggregatesFilter<"SystemLog"> | string
    source?: StringWithAggregatesFilter<"SystemLog"> | string
    classKey?: StringWithAggregatesFilter<"SystemLog"> | string
    payload?: StringWithAggregatesFilter<"SystemLog"> | string
    status?: StringWithAggregatesFilter<"SystemLog"> | string
  }

  export type ProcessingLogWhereInput = {
    AND?: ProcessingLogWhereInput | ProcessingLogWhereInput[]
    OR?: ProcessingLogWhereInput[]
    NOT?: ProcessingLogWhereInput | ProcessingLogWhereInput[]
    id?: BigIntFilter<"ProcessingLog"> | bigint | number
    classIndexId?: StringNullableFilter<"ProcessingLog"> | string | null
    classKey?: StringFilter<"ProcessingLog"> | string
    measuredWeight?: IntFilter<"ProcessingLog"> | number
    weightRange?: StringNullableFilter<"ProcessingLog"> | string | null
    assignedCrate?: StringNullableFilter<"ProcessingLog"> | string | null
    crateId?: StringNullableFilter<"ProcessingLog"> | string | null
    timestamp?: StringFilter<"ProcessingLog"> | string
    conveyorStation?: StringNullableFilter<"ProcessingLog"> | string | null
    sensorStatus?: StringNullableFilter<"ProcessingLog"> | string | null
    processingStatus?: StringFilter<"ProcessingLog"> | string
  }

  export type ProcessingLogOrderByWithRelationInput = {
    id?: SortOrder
    classIndexId?: SortOrderInput | SortOrder
    classKey?: SortOrder
    measuredWeight?: SortOrder
    weightRange?: SortOrderInput | SortOrder
    assignedCrate?: SortOrderInput | SortOrder
    crateId?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    conveyorStation?: SortOrderInput | SortOrder
    sensorStatus?: SortOrderInput | SortOrder
    processingStatus?: SortOrder
  }

  export type ProcessingLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: ProcessingLogWhereInput | ProcessingLogWhereInput[]
    OR?: ProcessingLogWhereInput[]
    NOT?: ProcessingLogWhereInput | ProcessingLogWhereInput[]
    classIndexId?: StringNullableFilter<"ProcessingLog"> | string | null
    classKey?: StringFilter<"ProcessingLog"> | string
    measuredWeight?: IntFilter<"ProcessingLog"> | number
    weightRange?: StringNullableFilter<"ProcessingLog"> | string | null
    assignedCrate?: StringNullableFilter<"ProcessingLog"> | string | null
    crateId?: StringNullableFilter<"ProcessingLog"> | string | null
    timestamp?: StringFilter<"ProcessingLog"> | string
    conveyorStation?: StringNullableFilter<"ProcessingLog"> | string | null
    sensorStatus?: StringNullableFilter<"ProcessingLog"> | string | null
    processingStatus?: StringFilter<"ProcessingLog"> | string
  }, "id">

  export type ProcessingLogOrderByWithAggregationInput = {
    id?: SortOrder
    classIndexId?: SortOrderInput | SortOrder
    classKey?: SortOrder
    measuredWeight?: SortOrder
    weightRange?: SortOrderInput | SortOrder
    assignedCrate?: SortOrderInput | SortOrder
    crateId?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    conveyorStation?: SortOrderInput | SortOrder
    sensorStatus?: SortOrderInput | SortOrder
    processingStatus?: SortOrder
    _count?: ProcessingLogCountOrderByAggregateInput
    _avg?: ProcessingLogAvgOrderByAggregateInput
    _max?: ProcessingLogMaxOrderByAggregateInput
    _min?: ProcessingLogMinOrderByAggregateInput
    _sum?: ProcessingLogSumOrderByAggregateInput
  }

  export type ProcessingLogScalarWhereWithAggregatesInput = {
    AND?: ProcessingLogScalarWhereWithAggregatesInput | ProcessingLogScalarWhereWithAggregatesInput[]
    OR?: ProcessingLogScalarWhereWithAggregatesInput[]
    NOT?: ProcessingLogScalarWhereWithAggregatesInput | ProcessingLogScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ProcessingLog"> | bigint | number
    classIndexId?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    classKey?: StringWithAggregatesFilter<"ProcessingLog"> | string
    measuredWeight?: IntWithAggregatesFilter<"ProcessingLog"> | number
    weightRange?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    assignedCrate?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    crateId?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    timestamp?: StringWithAggregatesFilter<"ProcessingLog"> | string
    conveyorStation?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    sensorStatus?: StringNullableWithAggregatesFilter<"ProcessingLog"> | string | null
    processingStatus?: StringWithAggregatesFilter<"ProcessingLog"> | string
  }

  export type CrateWhereInput = {
    AND?: CrateWhereInput | CrateWhereInput[]
    OR?: CrateWhereInput[]
    NOT?: CrateWhereInput | CrateWhereInput[]
    crateId?: StringFilter<"Crate"> | string
    classKey?: StringFilter<"Crate"> | string
    orderId?: StringFilter<"Crate"> | string
    pineappleCount?: IntFilter<"Crate"> | number
    maxCapacity?: IntFilter<"Crate"> | number
    totalWeightGrams?: IntFilter<"Crate"> | number
    status?: StringFilter<"Crate"> | string
    lastUpdated?: StringFilter<"Crate"> | string
    stationId?: StringFilter<"Crate"> | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }

  export type CrateOrderByWithRelationInput = {
    crateId?: SortOrder
    classKey?: SortOrder
    orderId?: SortOrder
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
    status?: SortOrder
    lastUpdated?: SortOrder
    stationId?: SortOrder
    order?: OrderOrderByWithRelationInput
  }

  export type CrateWhereUniqueInput = Prisma.AtLeast<{
    crateId?: string
    AND?: CrateWhereInput | CrateWhereInput[]
    OR?: CrateWhereInput[]
    NOT?: CrateWhereInput | CrateWhereInput[]
    classKey?: StringFilter<"Crate"> | string
    orderId?: StringFilter<"Crate"> | string
    pineappleCount?: IntFilter<"Crate"> | number
    maxCapacity?: IntFilter<"Crate"> | number
    totalWeightGrams?: IntFilter<"Crate"> | number
    status?: StringFilter<"Crate"> | string
    lastUpdated?: StringFilter<"Crate"> | string
    stationId?: StringFilter<"Crate"> | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }, "crateId">

  export type CrateOrderByWithAggregationInput = {
    crateId?: SortOrder
    classKey?: SortOrder
    orderId?: SortOrder
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
    status?: SortOrder
    lastUpdated?: SortOrder
    stationId?: SortOrder
    _count?: CrateCountOrderByAggregateInput
    _avg?: CrateAvgOrderByAggregateInput
    _max?: CrateMaxOrderByAggregateInput
    _min?: CrateMinOrderByAggregateInput
    _sum?: CrateSumOrderByAggregateInput
  }

  export type CrateScalarWhereWithAggregatesInput = {
    AND?: CrateScalarWhereWithAggregatesInput | CrateScalarWhereWithAggregatesInput[]
    OR?: CrateScalarWhereWithAggregatesInput[]
    NOT?: CrateScalarWhereWithAggregatesInput | CrateScalarWhereWithAggregatesInput[]
    crateId?: StringWithAggregatesFilter<"Crate"> | string
    classKey?: StringWithAggregatesFilter<"Crate"> | string
    orderId?: StringWithAggregatesFilter<"Crate"> | string
    pineappleCount?: IntWithAggregatesFilter<"Crate"> | number
    maxCapacity?: IntWithAggregatesFilter<"Crate"> | number
    totalWeightGrams?: IntWithAggregatesFilter<"Crate"> | number
    status?: StringWithAggregatesFilter<"Crate"> | string
    lastUpdated?: StringWithAggregatesFilter<"Crate"> | string
    stationId?: StringWithAggregatesFilter<"Crate"> | string
  }

  export type ConveyorStationWhereInput = {
    AND?: ConveyorStationWhereInput | ConveyorStationWhereInput[]
    OR?: ConveyorStationWhereInput[]
    NOT?: ConveyorStationWhereInput | ConveyorStationWhereInput[]
    stationId?: StringFilter<"ConveyorStation"> | string
    name?: StringFilter<"ConveyorStation"> | string
    status?: StringFilter<"ConveyorStation"> | string
    pineapplesProcessed?: IntFilter<"ConveyorStation"> | number
    currentWeight?: IntNullableFilter<"ConveyorStation"> | number | null
    currentClass?: StringNullableFilter<"ConveyorStation"> | string | null
    lastEventTime?: StringFilter<"ConveyorStation"> | string
    sensorHealth?: StringFilter<"ConveyorStation"> | string
  }

  export type ConveyorStationOrderByWithRelationInput = {
    stationId?: SortOrder
    name?: SortOrder
    status?: SortOrder
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrderInput | SortOrder
    currentClass?: SortOrderInput | SortOrder
    lastEventTime?: SortOrder
    sensorHealth?: SortOrder
  }

  export type ConveyorStationWhereUniqueInput = Prisma.AtLeast<{
    stationId?: string
    AND?: ConveyorStationWhereInput | ConveyorStationWhereInput[]
    OR?: ConveyorStationWhereInput[]
    NOT?: ConveyorStationWhereInput | ConveyorStationWhereInput[]
    name?: StringFilter<"ConveyorStation"> | string
    status?: StringFilter<"ConveyorStation"> | string
    pineapplesProcessed?: IntFilter<"ConveyorStation"> | number
    currentWeight?: IntNullableFilter<"ConveyorStation"> | number | null
    currentClass?: StringNullableFilter<"ConveyorStation"> | string | null
    lastEventTime?: StringFilter<"ConveyorStation"> | string
    sensorHealth?: StringFilter<"ConveyorStation"> | string
  }, "stationId">

  export type ConveyorStationOrderByWithAggregationInput = {
    stationId?: SortOrder
    name?: SortOrder
    status?: SortOrder
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrderInput | SortOrder
    currentClass?: SortOrderInput | SortOrder
    lastEventTime?: SortOrder
    sensorHealth?: SortOrder
    _count?: ConveyorStationCountOrderByAggregateInput
    _avg?: ConveyorStationAvgOrderByAggregateInput
    _max?: ConveyorStationMaxOrderByAggregateInput
    _min?: ConveyorStationMinOrderByAggregateInput
    _sum?: ConveyorStationSumOrderByAggregateInput
  }

  export type ConveyorStationScalarWhereWithAggregatesInput = {
    AND?: ConveyorStationScalarWhereWithAggregatesInput | ConveyorStationScalarWhereWithAggregatesInput[]
    OR?: ConveyorStationScalarWhereWithAggregatesInput[]
    NOT?: ConveyorStationScalarWhereWithAggregatesInput | ConveyorStationScalarWhereWithAggregatesInput[]
    stationId?: StringWithAggregatesFilter<"ConveyorStation"> | string
    name?: StringWithAggregatesFilter<"ConveyorStation"> | string
    status?: StringWithAggregatesFilter<"ConveyorStation"> | string
    pineapplesProcessed?: IntWithAggregatesFilter<"ConveyorStation"> | number
    currentWeight?: IntNullableWithAggregatesFilter<"ConveyorStation"> | number | null
    currentClass?: StringNullableWithAggregatesFilter<"ConveyorStation"> | string | null
    lastEventTime?: StringWithAggregatesFilter<"ConveyorStation"> | string
    sensorHealth?: StringWithAggregatesFilter<"ConveyorStation"> | string
  }

  export type WeightClassWhereInput = {
    AND?: WeightClassWhereInput | WeightClassWhereInput[]
    OR?: WeightClassWhereInput[]
    NOT?: WeightClassWhereInput | WeightClassWhereInput[]
    id?: IntFilter<"WeightClass"> | number
    name?: StringFilter<"WeightClass"> | string
    minWeight?: IntFilter<"WeightClass"> | number
    maxWeight?: IntFilter<"WeightClass"> | number
  }

  export type WeightClassOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type WeightClassWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WeightClassWhereInput | WeightClassWhereInput[]
    OR?: WeightClassWhereInput[]
    NOT?: WeightClassWhereInput | WeightClassWhereInput[]
    name?: StringFilter<"WeightClass"> | string
    minWeight?: IntFilter<"WeightClass"> | number
    maxWeight?: IntFilter<"WeightClass"> | number
  }, "id">

  export type WeightClassOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
    _count?: WeightClassCountOrderByAggregateInput
    _avg?: WeightClassAvgOrderByAggregateInput
    _max?: WeightClassMaxOrderByAggregateInput
    _min?: WeightClassMinOrderByAggregateInput
    _sum?: WeightClassSumOrderByAggregateInput
  }

  export type WeightClassScalarWhereWithAggregatesInput = {
    AND?: WeightClassScalarWhereWithAggregatesInput | WeightClassScalarWhereWithAggregatesInput[]
    OR?: WeightClassScalarWhereWithAggregatesInput[]
    NOT?: WeightClassScalarWhereWithAggregatesInput | WeightClassScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WeightClass"> | number
    name?: StringWithAggregatesFilter<"WeightClass"> | string
    minWeight?: IntWithAggregatesFilter<"WeightClass"> | number
    maxWeight?: IntWithAggregatesFilter<"WeightClass"> | number
  }

  export type OrderCreateInput = {
    id: string
    company: string
    classKey: string
    qtyProcessed?: number
    qtyTarget: number
    dueLabel: string
    status?: string
    urgent?: boolean
    title?: string | null
    startedLabel?: string | null
    createdAt?: Date | string
    crates?: CrateCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateInput = {
    id: string
    company: string
    classKey: string
    qtyProcessed?: number
    qtyTarget: number
    dueLabel: string
    status?: string
    urgent?: boolean
    title?: string | null
    startedLabel?: string | null
    createdAt?: Date | string
    crates?: CrateUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crates?: CrateUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crates?: CrateUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateManyInput = {
    id: string
    company: string
    classKey: string
    qtyProcessed?: number
    qtyTarget: number
    dueLabel: string
    status?: string
    urgent?: boolean
    title?: string | null
    startedLabel?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeviceCreateInput = {
    id: string
    classKey: string
    grams: number
    timestamp: string
  }

  export type DeviceUncheckedCreateInput = {
    id: string
    classKey: string
    grams: number
    timestamp: string
  }

  export type DeviceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    grams?: IntFieldUpdateOperationsInput | number
    timestamp?: StringFieldUpdateOperationsInput | string
  }

  export type DeviceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    grams?: IntFieldUpdateOperationsInput | number
    timestamp?: StringFieldUpdateOperationsInput | string
  }

  export type DeviceCreateManyInput = {
    id: string
    classKey: string
    grams: number
    timestamp: string
  }

  export type DeviceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    grams?: IntFieldUpdateOperationsInput | number
    timestamp?: StringFieldUpdateOperationsInput | string
  }

  export type DeviceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    grams?: IntFieldUpdateOperationsInput | number
    timestamp?: StringFieldUpdateOperationsInput | string
  }

  export type SystemLogCreateInput = {
    id?: bigint | number
    timestamp: string
    source: string
    classKey: string
    payload: string
    status: string
  }

  export type SystemLogUncheckedCreateInput = {
    id?: bigint | number
    timestamp: string
    source: string
    classKey: string
    payload: string
    status: string
  }

  export type SystemLogUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SystemLogUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SystemLogCreateManyInput = {
    id?: bigint | number
    timestamp: string
    source: string
    classKey: string
    payload: string
    status: string
  }

  export type SystemLogUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SystemLogUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ProcessingLogCreateInput = {
    id?: bigint | number
    classIndexId?: string | null
    classKey: string
    measuredWeight: number
    weightRange?: string | null
    assignedCrate?: string | null
    crateId?: string | null
    timestamp: string
    conveyorStation?: string | null
    sensorStatus?: string | null
    processingStatus: string
  }

  export type ProcessingLogUncheckedCreateInput = {
    id?: bigint | number
    classIndexId?: string | null
    classKey: string
    measuredWeight: number
    weightRange?: string | null
    assignedCrate?: string | null
    crateId?: string | null
    timestamp: string
    conveyorStation?: string | null
    sensorStatus?: string | null
    processingStatus: string
  }

  export type ProcessingLogUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    classIndexId?: NullableStringFieldUpdateOperationsInput | string | null
    classKey?: StringFieldUpdateOperationsInput | string
    measuredWeight?: IntFieldUpdateOperationsInput | number
    weightRange?: NullableStringFieldUpdateOperationsInput | string | null
    assignedCrate?: NullableStringFieldUpdateOperationsInput | string | null
    crateId?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: StringFieldUpdateOperationsInput | string
    conveyorStation?: NullableStringFieldUpdateOperationsInput | string | null
    sensorStatus?: NullableStringFieldUpdateOperationsInput | string | null
    processingStatus?: StringFieldUpdateOperationsInput | string
  }

  export type ProcessingLogUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    classIndexId?: NullableStringFieldUpdateOperationsInput | string | null
    classKey?: StringFieldUpdateOperationsInput | string
    measuredWeight?: IntFieldUpdateOperationsInput | number
    weightRange?: NullableStringFieldUpdateOperationsInput | string | null
    assignedCrate?: NullableStringFieldUpdateOperationsInput | string | null
    crateId?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: StringFieldUpdateOperationsInput | string
    conveyorStation?: NullableStringFieldUpdateOperationsInput | string | null
    sensorStatus?: NullableStringFieldUpdateOperationsInput | string | null
    processingStatus?: StringFieldUpdateOperationsInput | string
  }

  export type ProcessingLogCreateManyInput = {
    id?: bigint | number
    classIndexId?: string | null
    classKey: string
    measuredWeight: number
    weightRange?: string | null
    assignedCrate?: string | null
    crateId?: string | null
    timestamp: string
    conveyorStation?: string | null
    sensorStatus?: string | null
    processingStatus: string
  }

  export type ProcessingLogUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    classIndexId?: NullableStringFieldUpdateOperationsInput | string | null
    classKey?: StringFieldUpdateOperationsInput | string
    measuredWeight?: IntFieldUpdateOperationsInput | number
    weightRange?: NullableStringFieldUpdateOperationsInput | string | null
    assignedCrate?: NullableStringFieldUpdateOperationsInput | string | null
    crateId?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: StringFieldUpdateOperationsInput | string
    conveyorStation?: NullableStringFieldUpdateOperationsInput | string | null
    sensorStatus?: NullableStringFieldUpdateOperationsInput | string | null
    processingStatus?: StringFieldUpdateOperationsInput | string
  }

  export type ProcessingLogUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    classIndexId?: NullableStringFieldUpdateOperationsInput | string | null
    classKey?: StringFieldUpdateOperationsInput | string
    measuredWeight?: IntFieldUpdateOperationsInput | number
    weightRange?: NullableStringFieldUpdateOperationsInput | string | null
    assignedCrate?: NullableStringFieldUpdateOperationsInput | string | null
    crateId?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: StringFieldUpdateOperationsInput | string
    conveyorStation?: NullableStringFieldUpdateOperationsInput | string | null
    sensorStatus?: NullableStringFieldUpdateOperationsInput | string | null
    processingStatus?: StringFieldUpdateOperationsInput | string
  }

  export type CrateCreateInput = {
    crateId: string
    classKey: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
    order: OrderCreateNestedOneWithoutCratesInput
  }

  export type CrateUncheckedCreateInput = {
    crateId: string
    classKey: string
    orderId: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
  }

  export type CrateUpdateInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
    order?: OrderUpdateOneRequiredWithoutCratesNestedInput
  }

  export type CrateUncheckedUpdateInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }

  export type CrateCreateManyInput = {
    crateId: string
    classKey: string
    orderId: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
  }

  export type CrateUpdateManyMutationInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }

  export type CrateUncheckedUpdateManyInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }

  export type ConveyorStationCreateInput = {
    stationId: string
    name: string
    status?: string
    pineapplesProcessed?: number
    currentWeight?: number | null
    currentClass?: string | null
    lastEventTime: string
    sensorHealth?: string
  }

  export type ConveyorStationUncheckedCreateInput = {
    stationId: string
    name: string
    status?: string
    pineapplesProcessed?: number
    currentWeight?: number | null
    currentClass?: string | null
    lastEventTime: string
    sensorHealth?: string
  }

  export type ConveyorStationUpdateInput = {
    stationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    pineapplesProcessed?: IntFieldUpdateOperationsInput | number
    currentWeight?: NullableIntFieldUpdateOperationsInput | number | null
    currentClass?: NullableStringFieldUpdateOperationsInput | string | null
    lastEventTime?: StringFieldUpdateOperationsInput | string
    sensorHealth?: StringFieldUpdateOperationsInput | string
  }

  export type ConveyorStationUncheckedUpdateInput = {
    stationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    pineapplesProcessed?: IntFieldUpdateOperationsInput | number
    currentWeight?: NullableIntFieldUpdateOperationsInput | number | null
    currentClass?: NullableStringFieldUpdateOperationsInput | string | null
    lastEventTime?: StringFieldUpdateOperationsInput | string
    sensorHealth?: StringFieldUpdateOperationsInput | string
  }

  export type ConveyorStationCreateManyInput = {
    stationId: string
    name: string
    status?: string
    pineapplesProcessed?: number
    currentWeight?: number | null
    currentClass?: string | null
    lastEventTime: string
    sensorHealth?: string
  }

  export type ConveyorStationUpdateManyMutationInput = {
    stationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    pineapplesProcessed?: IntFieldUpdateOperationsInput | number
    currentWeight?: NullableIntFieldUpdateOperationsInput | number | null
    currentClass?: NullableStringFieldUpdateOperationsInput | string | null
    lastEventTime?: StringFieldUpdateOperationsInput | string
    sensorHealth?: StringFieldUpdateOperationsInput | string
  }

  export type ConveyorStationUncheckedUpdateManyInput = {
    stationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    pineapplesProcessed?: IntFieldUpdateOperationsInput | number
    currentWeight?: NullableIntFieldUpdateOperationsInput | number | null
    currentClass?: NullableStringFieldUpdateOperationsInput | string | null
    lastEventTime?: StringFieldUpdateOperationsInput | string
    sensorHealth?: StringFieldUpdateOperationsInput | string
  }

  export type WeightClassCreateInput = {
    name: string
    minWeight: number
    maxWeight: number
  }

  export type WeightClassUncheckedCreateInput = {
    id?: number
    name: string
    minWeight: number
    maxWeight: number
  }

  export type WeightClassUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    minWeight?: IntFieldUpdateOperationsInput | number
    maxWeight?: IntFieldUpdateOperationsInput | number
  }

  export type WeightClassUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    minWeight?: IntFieldUpdateOperationsInput | number
    maxWeight?: IntFieldUpdateOperationsInput | number
  }

  export type WeightClassCreateManyInput = {
    id?: number
    name: string
    minWeight: number
    maxWeight: number
  }

  export type WeightClassUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    minWeight?: IntFieldUpdateOperationsInput | number
    maxWeight?: IntFieldUpdateOperationsInput | number
  }

  export type WeightClassUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    minWeight?: IntFieldUpdateOperationsInput | number
    maxWeight?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type CrateListRelationFilter = {
    every?: CrateWhereInput
    some?: CrateWhereInput
    none?: CrateWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CrateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    company?: SortOrder
    classKey?: SortOrder
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
    dueLabel?: SortOrder
    status?: SortOrder
    urgent?: SortOrder
    title?: SortOrder
    startedLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    company?: SortOrder
    classKey?: SortOrder
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
    dueLabel?: SortOrder
    status?: SortOrder
    urgent?: SortOrder
    title?: SortOrder
    startedLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    company?: SortOrder
    classKey?: SortOrder
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
    dueLabel?: SortOrder
    status?: SortOrder
    urgent?: SortOrder
    title?: SortOrder
    startedLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    qtyProcessed?: SortOrder
    qtyTarget?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DeviceCountOrderByAggregateInput = {
    id?: SortOrder
    classKey?: SortOrder
    grams?: SortOrder
    timestamp?: SortOrder
  }

  export type DeviceAvgOrderByAggregateInput = {
    grams?: SortOrder
  }

  export type DeviceMaxOrderByAggregateInput = {
    id?: SortOrder
    classKey?: SortOrder
    grams?: SortOrder
    timestamp?: SortOrder
  }

  export type DeviceMinOrderByAggregateInput = {
    id?: SortOrder
    classKey?: SortOrder
    grams?: SortOrder
    timestamp?: SortOrder
  }

  export type DeviceSumOrderByAggregateInput = {
    grams?: SortOrder
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type SystemLogCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    source?: SortOrder
    classKey?: SortOrder
    payload?: SortOrder
    status?: SortOrder
  }

  export type SystemLogAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SystemLogMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    source?: SortOrder
    classKey?: SortOrder
    payload?: SortOrder
    status?: SortOrder
  }

  export type SystemLogMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    source?: SortOrder
    classKey?: SortOrder
    payload?: SortOrder
    status?: SortOrder
  }

  export type SystemLogSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type ProcessingLogCountOrderByAggregateInput = {
    id?: SortOrder
    classIndexId?: SortOrder
    classKey?: SortOrder
    measuredWeight?: SortOrder
    weightRange?: SortOrder
    assignedCrate?: SortOrder
    crateId?: SortOrder
    timestamp?: SortOrder
    conveyorStation?: SortOrder
    sensorStatus?: SortOrder
    processingStatus?: SortOrder
  }

  export type ProcessingLogAvgOrderByAggregateInput = {
    id?: SortOrder
    measuredWeight?: SortOrder
  }

  export type ProcessingLogMaxOrderByAggregateInput = {
    id?: SortOrder
    classIndexId?: SortOrder
    classKey?: SortOrder
    measuredWeight?: SortOrder
    weightRange?: SortOrder
    assignedCrate?: SortOrder
    crateId?: SortOrder
    timestamp?: SortOrder
    conveyorStation?: SortOrder
    sensorStatus?: SortOrder
    processingStatus?: SortOrder
  }

  export type ProcessingLogMinOrderByAggregateInput = {
    id?: SortOrder
    classIndexId?: SortOrder
    classKey?: SortOrder
    measuredWeight?: SortOrder
    weightRange?: SortOrder
    assignedCrate?: SortOrder
    crateId?: SortOrder
    timestamp?: SortOrder
    conveyorStation?: SortOrder
    sensorStatus?: SortOrder
    processingStatus?: SortOrder
  }

  export type ProcessingLogSumOrderByAggregateInput = {
    id?: SortOrder
    measuredWeight?: SortOrder
  }

  export type OrderScalarRelationFilter = {
    is?: OrderWhereInput
    isNot?: OrderWhereInput
  }

  export type CrateCountOrderByAggregateInput = {
    crateId?: SortOrder
    classKey?: SortOrder
    orderId?: SortOrder
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
    status?: SortOrder
    lastUpdated?: SortOrder
    stationId?: SortOrder
  }

  export type CrateAvgOrderByAggregateInput = {
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
  }

  export type CrateMaxOrderByAggregateInput = {
    crateId?: SortOrder
    classKey?: SortOrder
    orderId?: SortOrder
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
    status?: SortOrder
    lastUpdated?: SortOrder
    stationId?: SortOrder
  }

  export type CrateMinOrderByAggregateInput = {
    crateId?: SortOrder
    classKey?: SortOrder
    orderId?: SortOrder
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
    status?: SortOrder
    lastUpdated?: SortOrder
    stationId?: SortOrder
  }

  export type CrateSumOrderByAggregateInput = {
    pineappleCount?: SortOrder
    maxCapacity?: SortOrder
    totalWeightGrams?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ConveyorStationCountOrderByAggregateInput = {
    stationId?: SortOrder
    name?: SortOrder
    status?: SortOrder
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrder
    currentClass?: SortOrder
    lastEventTime?: SortOrder
    sensorHealth?: SortOrder
  }

  export type ConveyorStationAvgOrderByAggregateInput = {
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrder
  }

  export type ConveyorStationMaxOrderByAggregateInput = {
    stationId?: SortOrder
    name?: SortOrder
    status?: SortOrder
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrder
    currentClass?: SortOrder
    lastEventTime?: SortOrder
    sensorHealth?: SortOrder
  }

  export type ConveyorStationMinOrderByAggregateInput = {
    stationId?: SortOrder
    name?: SortOrder
    status?: SortOrder
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrder
    currentClass?: SortOrder
    lastEventTime?: SortOrder
    sensorHealth?: SortOrder
  }

  export type ConveyorStationSumOrderByAggregateInput = {
    pineapplesProcessed?: SortOrder
    currentWeight?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type WeightClassCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type WeightClassAvgOrderByAggregateInput = {
    id?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type WeightClassMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type WeightClassMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type WeightClassSumOrderByAggregateInput = {
    id?: SortOrder
    minWeight?: SortOrder
    maxWeight?: SortOrder
  }

  export type CrateCreateNestedManyWithoutOrderInput = {
    create?: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput> | CrateCreateWithoutOrderInput[] | CrateUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: CrateCreateOrConnectWithoutOrderInput | CrateCreateOrConnectWithoutOrderInput[]
    createMany?: CrateCreateManyOrderInputEnvelope
    connect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
  }

  export type CrateUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput> | CrateCreateWithoutOrderInput[] | CrateUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: CrateCreateOrConnectWithoutOrderInput | CrateCreateOrConnectWithoutOrderInput[]
    createMany?: CrateCreateManyOrderInputEnvelope
    connect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type CrateUpdateManyWithoutOrderNestedInput = {
    create?: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput> | CrateCreateWithoutOrderInput[] | CrateUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: CrateCreateOrConnectWithoutOrderInput | CrateCreateOrConnectWithoutOrderInput[]
    upsert?: CrateUpsertWithWhereUniqueWithoutOrderInput | CrateUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: CrateCreateManyOrderInputEnvelope
    set?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    disconnect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    delete?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    connect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    update?: CrateUpdateWithWhereUniqueWithoutOrderInput | CrateUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: CrateUpdateManyWithWhereWithoutOrderInput | CrateUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: CrateScalarWhereInput | CrateScalarWhereInput[]
  }

  export type CrateUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput> | CrateCreateWithoutOrderInput[] | CrateUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: CrateCreateOrConnectWithoutOrderInput | CrateCreateOrConnectWithoutOrderInput[]
    upsert?: CrateUpsertWithWhereUniqueWithoutOrderInput | CrateUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: CrateCreateManyOrderInputEnvelope
    set?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    disconnect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    delete?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    connect?: CrateWhereUniqueInput | CrateWhereUniqueInput[]
    update?: CrateUpdateWithWhereUniqueWithoutOrderInput | CrateUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: CrateUpdateManyWithWhereWithoutOrderInput | CrateUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: CrateScalarWhereInput | CrateScalarWhereInput[]
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type OrderCreateNestedOneWithoutCratesInput = {
    create?: XOR<OrderCreateWithoutCratesInput, OrderUncheckedCreateWithoutCratesInput>
    connectOrCreate?: OrderCreateOrConnectWithoutCratesInput
    connect?: OrderWhereUniqueInput
  }

  export type OrderUpdateOneRequiredWithoutCratesNestedInput = {
    create?: XOR<OrderCreateWithoutCratesInput, OrderUncheckedCreateWithoutCratesInput>
    connectOrCreate?: OrderCreateOrConnectWithoutCratesInput
    upsert?: OrderUpsertWithoutCratesInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutCratesInput, OrderUpdateWithoutCratesInput>, OrderUncheckedUpdateWithoutCratesInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type CrateCreateWithoutOrderInput = {
    crateId: string
    classKey: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
  }

  export type CrateUncheckedCreateWithoutOrderInput = {
    crateId: string
    classKey: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
  }

  export type CrateCreateOrConnectWithoutOrderInput = {
    where: CrateWhereUniqueInput
    create: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput>
  }

  export type CrateCreateManyOrderInputEnvelope = {
    data: CrateCreateManyOrderInput | CrateCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type CrateUpsertWithWhereUniqueWithoutOrderInput = {
    where: CrateWhereUniqueInput
    update: XOR<CrateUpdateWithoutOrderInput, CrateUncheckedUpdateWithoutOrderInput>
    create: XOR<CrateCreateWithoutOrderInput, CrateUncheckedCreateWithoutOrderInput>
  }

  export type CrateUpdateWithWhereUniqueWithoutOrderInput = {
    where: CrateWhereUniqueInput
    data: XOR<CrateUpdateWithoutOrderInput, CrateUncheckedUpdateWithoutOrderInput>
  }

  export type CrateUpdateManyWithWhereWithoutOrderInput = {
    where: CrateScalarWhereInput
    data: XOR<CrateUpdateManyMutationInput, CrateUncheckedUpdateManyWithoutOrderInput>
  }

  export type CrateScalarWhereInput = {
    AND?: CrateScalarWhereInput | CrateScalarWhereInput[]
    OR?: CrateScalarWhereInput[]
    NOT?: CrateScalarWhereInput | CrateScalarWhereInput[]
    crateId?: StringFilter<"Crate"> | string
    classKey?: StringFilter<"Crate"> | string
    orderId?: StringFilter<"Crate"> | string
    pineappleCount?: IntFilter<"Crate"> | number
    maxCapacity?: IntFilter<"Crate"> | number
    totalWeightGrams?: IntFilter<"Crate"> | number
    status?: StringFilter<"Crate"> | string
    lastUpdated?: StringFilter<"Crate"> | string
    stationId?: StringFilter<"Crate"> | string
  }

  export type OrderCreateWithoutCratesInput = {
    id: string
    company: string
    classKey: string
    qtyProcessed?: number
    qtyTarget: number
    dueLabel: string
    status?: string
    urgent?: boolean
    title?: string | null
    startedLabel?: string | null
    createdAt?: Date | string
  }

  export type OrderUncheckedCreateWithoutCratesInput = {
    id: string
    company: string
    classKey: string
    qtyProcessed?: number
    qtyTarget: number
    dueLabel: string
    status?: string
    urgent?: boolean
    title?: string | null
    startedLabel?: string | null
    createdAt?: Date | string
  }

  export type OrderCreateOrConnectWithoutCratesInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutCratesInput, OrderUncheckedCreateWithoutCratesInput>
  }

  export type OrderUpsertWithoutCratesInput = {
    update: XOR<OrderUpdateWithoutCratesInput, OrderUncheckedUpdateWithoutCratesInput>
    create: XOR<OrderCreateWithoutCratesInput, OrderUncheckedCreateWithoutCratesInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutCratesInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutCratesInput, OrderUncheckedUpdateWithoutCratesInput>
  }

  export type OrderUpdateWithoutCratesInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateWithoutCratesInput = {
    id?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    qtyProcessed?: IntFieldUpdateOperationsInput | number
    qtyTarget?: IntFieldUpdateOperationsInput | number
    dueLabel?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    urgent?: BoolFieldUpdateOperationsInput | boolean
    title?: NullableStringFieldUpdateOperationsInput | string | null
    startedLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrateCreateManyOrderInput = {
    crateId: string
    classKey: string
    pineappleCount?: number
    maxCapacity?: number
    totalWeightGrams?: number
    status?: string
    lastUpdated: string
    stationId: string
  }

  export type CrateUpdateWithoutOrderInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }

  export type CrateUncheckedUpdateWithoutOrderInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }

  export type CrateUncheckedUpdateManyWithoutOrderInput = {
    crateId?: StringFieldUpdateOperationsInput | string
    classKey?: StringFieldUpdateOperationsInput | string
    pineappleCount?: IntFieldUpdateOperationsInput | number
    maxCapacity?: IntFieldUpdateOperationsInput | number
    totalWeightGrams?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    lastUpdated?: StringFieldUpdateOperationsInput | string
    stationId?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}