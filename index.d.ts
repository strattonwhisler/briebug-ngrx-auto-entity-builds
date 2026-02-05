import * as i0 from '@angular/core';
import { ModuleWithProviders, Provider, EnvironmentProviders, Type, InjectionToken, Signal } from '@angular/core';
import { ActionReducer, Store, Action, ActionCreator, MemoizedSelector, Selector } from '@ngrx/store';
import * as rxjs from 'rxjs';
import { Observable, OperatorFunction } from 'rxjs';
import * as _ngrx_effects from '@ngrx/effects';
import { Actions } from '@ngrx/effects';
import * as _briebug_ngrx_auto_entity from '@briebug/ngrx-auto-entity';

interface NgRxAutoEntityModuleConfig {
    excludeEffects?: boolean;
}
declare class NgRxAutoEntityRootModuleWithEffects {
    static ɵfac: i0.ɵɵFactoryDeclaration<NgRxAutoEntityRootModuleWithEffects, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgRxAutoEntityRootModuleWithEffects, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgRxAutoEntityRootModuleWithEffects>;
}
declare class NgRxAutoEntityRootModuleNoEntityEffects {
    static ɵfac: i0.ɵɵFactoryDeclaration<NgRxAutoEntityRootModuleNoEntityEffects, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgRxAutoEntityRootModuleNoEntityEffects, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgRxAutoEntityRootModuleNoEntityEffects>;
}
declare class NgRxAutoEntityRootModuleNoEffects {
    static ɵfac: i0.ɵɵFactoryDeclaration<NgRxAutoEntityRootModuleNoEffects, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgRxAutoEntityRootModuleNoEffects, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgRxAutoEntityRootModuleNoEffects>;
}
declare class NgRxAutoEntityFeatureModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<NgRxAutoEntityFeatureModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgRxAutoEntityFeatureModule, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgRxAutoEntityFeatureModule>;
}
declare class NgrxAutoEntityModule {
    /** @deprecated use {@link provideAutoEntityStore} */
    static forRoot(): ModuleWithProviders<NgRxAutoEntityRootModuleWithEffects>;
    /** @deprecated use {@link provideAutoEntityStore} passing in {@link withoutEntityEffects} */
    static forRootNoEntityEffects(): ModuleWithProviders<NgRxAutoEntityRootModuleNoEntityEffects>;
    /** @deprecated use {@link provideAutoEntityStore} passing in {@link withoutEntityEffects} and {@link withoutExtraEffects} */
    static forRootNoEffects(): ModuleWithProviders<NgRxAutoEntityRootModuleNoEffects>;
    /** @deprecated use {@link provideAutoEntityState} */
    static forFeature(): ModuleWithProviders<NgRxAutoEntityFeatureModule>;
    static ɵfac: i0.ɵɵFactoryDeclaration<NgrxAutoEntityModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgrxAutoEntityModule, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgrxAutoEntityModule>;
}

/**
 * Provides standard reducer functions to support entity store structure
 *
 * @param reducer - The next reducer to be applied
 */
declare function autoEntityMetaReducer(reducer: ActionReducer<any>): ActionReducer<any>;

interface NgRxAutoEntityFeature<FeatureKind extends NgRxAutoEntityFeatureKind> {
    ɵkind: FeatureKind;
    ɵproviders: Provider[];
}
declare function getNgRxAutoEntityMetaReducer(): typeof autoEntityMetaReducer;
/**
 * Provides the global Auto-Entity providers.
 *
 * @usageNotes
 *
 * ### Providing Auto-Entity
 *
 * ```
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideStore(appReducer)
 *     provideAutoEntityStore(),
 *   ]
 * })
 * ```
 *
 * @publicApi
 * @param features A list of Auto-Entity features to include.
 * @returns A set of providers to set up the Auto-Entity global state.
 */
declare function provideAutoEntityStore(...features: NgRxAutoEntityFeatures[]): EnvironmentProviders;
/**
 * Provides the feature level Auto-Entity providers.
 *
 * @usageNotes
 *
 * ### Providing an Auto-Entity Feature State
 *
 * ```
 * provideState(featureState),
 * provideAutoEntityState()
 * ```
 *
 * @publicApi
 * @returns A set of providers to set up an Auto-Entity feature state.
 */
declare function provideAutoEntityState(): EnvironmentProviders;
/**
 * Provides an entity's service.
 *
 * This will reuse existing services when possible.
 *
 * @usageNotes
 *
 * ### Providing an Entity's Service
 *
 * ```
 * provideEntityService(Products, ProductsService)
 * ```
 *
 * @publicApi
 * @param modelType The entity model to provide a service for.
 * @param service The service to provide.
 * @returns A set of providers to set up an entity's service.
 */
declare function provideEntityService(modelType: Type<any>, service: Type<any>): EnvironmentProviders;
type CustomStoreFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.CustomStoreFeature>;
/**
 * Customize the provided Auto-Entity Store.
 * @param storeProvider
 */
declare function withCustomStore(storeProvider: Type<Store> | InjectionToken<Store>): CustomStoreFeature;
type EntityEffectsFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.EntityEffectsFeature>;
/**
 * Prevent Auto-Entity from registering its entity effects.
 */
declare function withoutEntityEffects(): EntityEffectsFeature;
type ExtraEffectsFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.ExtraEffectsFeature>;
/**
 * Prevent Auto-Entity from registering its extra effects.
 *
 * This includes all select, deselect, and edit effects.
 */
declare function withoutExtraEffects(): ExtraEffectsFeature;
type NgRxAutoEntityFeatures = CustomStoreFeature | EntityEffectsFeature | ExtraEffectsFeature;
declare const enum NgRxAutoEntityFeatureKind {
    CustomStoreFeature = 0,
    EntityEffectsFeature = 1,
    ExtraEffectsFeature = 2
}

interface IPage {
    page: number;
    size: number;
}
type Page = IPage;
interface IPageInfo {
    page: Page;
    totalCount: number;
}

type RangeValue = string | number | Date;
interface IStartEndRange {
    start: RangeValue;
    end: RangeValue;
}
interface IFirstLastRange {
    first: RangeValue;
    last: RangeValue;
}
interface ISkipTakeRange {
    skip: number;
    take: number;
}
type Range = IStartEndRange | IFirstLastRange | ISkipTakeRange;
interface IRangeInfo {
    range: Range;
    totalCount: number;
}

type EntityIdentity = string | number;

/**
 * Structure for how entities are stored within the `entities` state property:
 * a single object with the key being each entity's @Key value and the value being the entity itself
 */
interface IEntityDictionary<TModel> {
    [key: string]: TModel;
}
/**
 * Structure for how entity selections are stored
 */
interface IEntitySelections {
    currentEntityKey?: EntityIdentity;
    currentEntitiesKeys?: EntityIdentity[];
}
/**
 * Structure for how entity edits are stored
 */
interface IEntityEdits<TModel> {
    editedEntity?: Partial<TModel>;
    isDirty?: boolean;
}
/**
 * Structure for how entity paging info is stored
 */
interface IEntityPaging {
    currentPage?: Page;
    currentRange?: Range;
    totalPageableCount?: number;
}
/**
 * Structure for how entity tracking is stored
 */
interface IEntityTracking {
    isLoading?: boolean;
    isSaving?: boolean;
    isDeleting?: boolean;
    loadedAt?: number;
    savedAt?: number;
    createdAt?: number;
    updatedAt?: number;
    replacedAt?: number;
    deletedAt?: number;
}
/**
 * Structure for how entities are stored, including useful computed properties
 * such as an array of their keys, status flags, timestamps, etc.
 */
interface IEntityState<TModel> {
    entities: IEntityDictionary<TModel>;
    ids: EntityIdentity[];
    selections?: IEntitySelections;
    edits?: IEntityEdits<TModel>;
    paging?: IEntityPaging;
    tracking?: IEntityTracking;
}

declare enum EntityActionTypes {
    Load = "[Entity] (Generic) Load",
    LoadIfNecessary = "[Entity] (Generic) Load (If Necessary)",
    LoadSuccess = "[Entity] (Generic) Load: Success",
    LoadFailure = "[Entity] (Generic) Load: Failure",
    LoadMany = "[Entity] (Generic) Load Many",
    LoadManyIfNecessary = "[Entity] (Generic) Load Many (If Necessary)",
    LoadManySuccess = "[Entity] (Generic) Load Many: Success",
    LoadManyFailure = "[Entity] (Generic) Load Many: Failure",
    LoadAll = "[Entity] (Generic) Load All",
    LoadAllIfNecessary = "[Entity] (Generic) Load All (If Necessary)",
    LoadAllSuccess = "[Entity] (Generic) Load All: Success",
    LoadAllFailure = "[Entity] (Generic) Load All: Failure",
    LoadPage = "[Entity] (Generic) Load Page",
    LoadPageIfNecessary = "[Entity] (Generic) Load Page (If Necessary)",
    LoadPageSuccess = "[Entity] (Generic) Load Page: Success",
    LoadPageFailure = "[Entity] (Generic) Load Page: Failure",
    LoadRange = "[Entity] (Generic) Load Range",
    LoadRangeIfNecessary = "[Entity] (Generic) Load Range (If Necessary)",
    LoadRangeSuccess = "[Entity] (Generic) Load Range: Success",
    LoadRangeFailure = "[Entity] (Generic) Load Range: Failure",
    Create = "[Entity] (Generic) Create",
    CreateSuccess = "[Entity] (Generic) Create: Success",
    CreateFailure = "[Entity] (Generic) Create: Failure",
    CreateMany = "[Entity] (Generic) Create Many",
    CreateManySuccess = "[Entity] (Generic) Create Many: Success",
    CreateManyFailure = "[Entity] (Generic) Create Many: Failure",
    Update = "[Entity] (Generic) Update",
    UpdateSuccess = "[Entity] (Generic) Update: Success",
    UpdateFailure = "[Entity] (Generic) Update: Failure",
    UpdateMany = "[Entity] (Generic) Update Many",
    UpdateManySuccess = "[Entity] (Generic) Update Many: Success",
    UpdateManyFailure = "[Entity] (Generic) Update Many: Failure",
    Upsert = "[Entity] (Generic) Upsert",
    UpsertSuccess = "[Entity] (Generic) Upsert: Success",
    UpsertFailure = "[Entity] (Generic) Upsert: Failure",
    UpsertMany = "[Entity] (Generic) Upsert Many",
    UpsertManySuccess = "[Entity] (Generic) Upsert Many: Success",
    UpsertManyFailure = "[Entity] (Generic) Upsert Many: Failure",
    Replace = "[Entity] (Generic) Replace",
    ReplaceSuccess = "[Entity] (Generic) Replace: Success",
    ReplaceFailure = "[Entity] (Generic) Replace: Failure",
    ReplaceMany = "[Entity] (Generic) Replace Many",
    ReplaceManySuccess = "[Entity] (Generic) Replace Many: Success",
    ReplaceManyFailure = "[Entity] (Generic) Replace Many: Failure",
    Delete = "[Entity] (Generic) Delete",
    DeleteSuccess = "[Entity] (Generic) Delete: Success",
    DeleteFailure = "[Entity] (Generic) Delete: Failure",
    DeleteMany = "[Entity] (Generic) Delete Many",
    DeleteManySuccess = "[Entity] (Generic) Delete Many: Success",
    DeleteManyFailure = "[Entity] (Generic) Delete Many: Failure",
    DeleteByKey = "[Entity] (Generic) Delete by key",
    DeleteByKeySuccess = "[Entity] (Generic) Delete by key: Success",
    DeleteByKeyFailure = "[Entity] (Generic) Delete by key: Failure",
    DeleteManyByKeys = "[Entity] (Generic) Delete many by keys",
    DeleteManyByKeysSuccess = "[Entity] (Generic) Delete many by keys: Success",
    DeleteManyByKeysFailure = "[Entity] (Generic) Delete many by keys: Failure",
    Clear = "[Entity] (Generic) Clear",
    Select = "[Entity] (Generic) Select",
    SelectByKey = "[Entity] (Generic) Select by Key",
    Selected = "[Entity] (Generic) Selection",
    SelectMany = "[Entity] (Generic) Select Many",
    SelectMore = "[Entity] (Generic) Select More",
    SelectManyByKeys = "[Entity] (Generic) Select Many by Keys",
    SelectMoreByKeys = "[Entity] (Generic) Select More by Keys",
    SelectedMany = "[Entity] (Generic) Selection of Many",
    SelectedMore = "[Entity] (Generic) Selection of More",
    Deselect = "[Entity] (Generic) Deselect",
    Deselected = "[Entity] (Generic) Deselection",
    DeselectMany = "[Entity] (Generic) Deselect of Many",
    DeselectManyByKeys = "[Entity] (Generic) Deselect of Many by Keys",
    DeselectAll = "[Entity] (Generic) Deselect of All",
    DeselectedMany = "[Entity] (Generic) Deselection of Many",
    EditNew = "[Entity] (Generic) Edit New",
    Edit = "[Entity] (Generic) Edit",
    EditByKey = "[Entity] (Generic) Edit by Key",
    Edited = "[Entity] (Generic) Edited",
    EditedByKey = "[Entity] (Generic) Edited by Key",
    Change = "[Entity] (Generic) Change",
    Changed = "[Entity] (Generic) Changed",
    EndEdit = "[Entity] (Generic) Edit: End",
    EditEnded = "[Entity] (Generic) Edit: Ended"
}

type IEffectExclusions = {
    readonly [action in any | EntityActionTypes]: boolean;
};

/**
 * Defines effect exceptions for the decorated model.
 */
interface IEffectExcept {
    except?: (...actions: EntityActionTypes[]) => IEffectExclusions;
}
/**
 * Defines an entity data transformer capable of transforming data to and from the server.
 */
interface IEntityTransformer {
    fromServer?: (data: any, criteria?: any) => any;
    toServer?: (entity: any, criteria?: any) => any;
}
type EntityComparer = (a: any, b: any) => number;
interface IEntityComparerMap {
    [key: string]: EntityComparer | string;
}
interface IEntityNames {
    modelName: string;
    pluralName?: string;
    uriName?: string;
}
declare enum EntityAge {
    Minute = 60,
    Hour = 3600,
    QuarterDay = 21600,
    HalfDay = 43200,
    Day = 86400,
    Week = 604800
}
/**
 * The options that may be configured for a decorated entity model.
 *
 * @property comparer - (optional) A default comparer for sorting entities on selection
 * @property comparers - (optional) A set of comparer functions or named comparer references for sorting entities
 * @property transform - (optional) A set of entity transform objects that may be composed, in order, to transform the entity
 * @property excludeEffects - (optional) The effect exclusion config
 *   @see IEffectExclusions
 * @property defaultMaxAge - (optional) A default maximum age, in seconds, after which load*IfNecessary actions will always load
 */
interface IEntityOptions extends IEntityNames {
    comparer?: EntityComparer;
    comparers?: IEntityComparerMap;
    transform?: IEntityTransformer[];
    excludeEffects?: IEffectExclusions | IEffectExcept;
    defaultMaxAge?: number | EntityAge;
}

/**
 * Descriptor of an Entity model and related metadata.
 */
interface IEntityInfo extends IEntityOptions {
    modelType: new () => any;
}

/**
 * Constructor type for an Entity model.
 */
type TNew<TModel> = new () => TModel;

interface ICorrelatedAction {
    correlationId: string;
}
interface IEntityAction extends Action, ICorrelatedAction {
    actionType: EntityActionTypes;
    info: IEntityInfo;
}
/**
 * Structure for all of this library's actions
 */
declare abstract class EntityAction<TModel> implements IEntityAction {
    actionType: EntityActionTypes;
    correlationId: string;
    type: string;
    info: IEntityInfo;
    protected constructor(type: TNew<TModel>, actionType: EntityActionTypes, correlationId?: string);
}

/**
 * Clears all entities for this model from state
 */
declare class Clear<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}

/**
 * Creates a single entity, corresponding to HTTP POST operation
 */
declare class Create<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class CreateSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class CreateFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, error: any, entity: TModel, criteria?: any, correlationId?: string);
}
/**
 * Creates many entities, corresponding to HTTP POST operation
 */
declare class CreateMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class CreateManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class CreateManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, entities: TModel[], criteria?: any, correlationId?: string);
}

/**
 * Deletes a single entity, corresponding to HTTP DELETE operation
 */
declare class Delete<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class DeleteSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class DeleteFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, error: any, entity: TModel, criteria?: any, correlationId?: string);
}
/**
 * Deletes many entities, corresponding to HTTP DELETE operation
 */
declare class DeleteMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class DeleteManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class DeleteManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, entities: TModel[], criteria?: any, correlationId?: string);
}

/**
 * Deletes a single entity by key, corresponding to HTTP DELETE operation
 */
declare class DeleteByKey<TModel> extends EntityAction<TModel> {
    key: EntityIdentity;
    criteria?: any;
    constructor(type: new () => TModel, key: EntityIdentity, criteria?: any, correlationId?: string);
}
declare class DeleteByKeySuccess<TModel> extends EntityAction<TModel> {
    key: EntityIdentity;
    criteria?: any;
    constructor(type: new () => TModel, key: EntityIdentity, criteria?: any, correlationId?: string);
}
declare class DeleteByKeyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    key: EntityIdentity;
    criteria?: any;
    constructor(type: new () => TModel, error: any, key: EntityIdentity, criteria?: any, correlationId?: string);
}
/**
 * Deletes many entities, corresponding to HTTP DELETE operation
 */
declare class DeleteManyByKeys<TModel> extends EntityAction<TModel> {
    keys: EntityIdentity[];
    criteria?: any;
    constructor(type: new () => TModel, keys: EntityIdentity[], criteria?: any, correlationId?: string);
}
declare class DeleteManyByKeysSuccess<TModel> extends EntityAction<TModel> {
    keys: EntityIdentity[];
    criteria?: any;
    constructor(type: new () => TModel, keys: EntityIdentity[], criteria?: any, correlationId?: string);
}
declare class DeleteManyByKeysFailure<TModel> extends EntityAction<TModel> {
    error: any;
    keys: EntityIdentity[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, keys: EntityIdentity[], criteria?: any, correlationId?: string);
}

/**
 * De-selects a single entity in the store
 */
declare class Deselect<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}
/**
 * De-selects many entities in the store
 */
declare class DeselectMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    constructor(type: new () => TModel, entities: TModel[], correlationId?: string);
}
/**
 * De-selects many entities in the store by entity keys
 */
declare class DeselectManyByKeys<TModel> extends EntityAction<TModel> {
    entitiesKeys: EntityIdentity[];
    constructor(type: new () => TModel, entitiesKeys: EntityIdentity[], correlationId?: string);
}
/**
 * De-selects all entities in the store
 */
declare class DeselectAll<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}
/**
 * Indicates the de-selection of a single entity in the store
 */
declare class Deselected<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}
/**
 * Indicates the de-selection of many entities in the store
 */
declare class DeselectedMany<TModel> extends EntityAction<TModel> {
    entities: Array<TModel | EntityIdentity> | null;
    constructor(type: new () => TModel, entities: Array<TModel | EntityIdentity> | null, correlationId?: string);
}

/**
 * Tracks a new entity as being edited in the store
 */
declare class EditNew<TModel> extends EntityAction<TModel> {
    entity?: Partial<TModel>;
    constructor(type: new () => TModel, entity?: Partial<TModel>, correlationId?: string);
}
/**
 * Tracks an entity as being edited in the store
 */
declare class Edit<TModel> extends EntityAction<TModel> {
    entity: Partial<TModel>;
    constructor(type: new () => TModel, entity: Partial<TModel>, correlationId?: string);
}
/**
 * Tracks an entity (by its key) as being edited in the store
 */
declare class EditByKey<TModel> extends EntityAction<TModel> {
    key: EntityIdentity;
    constructor(type: new () => TModel, key: EntityIdentity, correlationId?: string);
}
/**
 * Indicates an entity is being tracked as edited in the store
 */
declare class Edited<TModel> extends EntityAction<TModel> {
    entity: Partial<TModel>;
    constructor(type: new () => TModel, entity: Partial<TModel>, correlationId?: string);
}
/**
 * Indicates an entity (by its key) is being tracked as edited in the store
 */
declare class EditedByKey<TModel> extends EntityAction<TModel> {
    key: EntityIdentity;
    constructor(type: new () => TModel, key: EntityIdentity, correlationId?: string);
}
/**
 * Indicates a change is occurring to the edited entity in the store
 */
declare class Change<TModel> extends EntityAction<TModel> {
    entity: Partial<TModel>;
    constructor(type: new () => TModel, entity: Partial<TModel>, correlationId?: string);
}
/**
 * Indicates a change has occurred to the edited entity in the store
 */
declare class Changed<TModel> extends EntityAction<TModel> {
    entity: Partial<TModel>;
    constructor(type: new () => TModel, entity: Partial<TModel>, correlationId?: string);
}
/**
 * Ends editing of currently edited entity and clears it from state
 */
declare class EndEdit<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}
/**
 * Indicates editing of currently edited entity has ended
 */
declare class EditEnded<TModel> extends EntityAction<TModel> {
    constructor(type: new () => TModel, correlationId?: string);
}

/**
 * Loads a single instance of an entity if necessary
 * HTTP GET /entity/:id operation
 *
 * @remarks:
 * This action will only load the entity if it does not exist in state, referenced by key
 * This is an alternative initiation action that will ultimately result in Load being dispatched
 *
 * @param type - The entity model decorated with @Entity
 * @param keys - (optional) The keys of the entity you wish to load
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadIfNecessary<TModel> extends EntityAction<TModel> {
    keys?: any;
    maxAge?: number;
    criteria?: any;
    constructor(type: new () => TModel, keys?: any, maxAge?: number, criteria?: any, correlationId?: string);
}
/**
 * Loads a single instance of an entity
 * HTTP GET /entity/:id
 *
 * @remarks
 * The loaded entity will replace any existing entity in state
 *
 * @param type - The entity model decorated with @Entity
 * @param keys - (optional) The keys of the entity you wish to load
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class Load<TModel> extends EntityAction<TModel> {
    keys?: any;
    criteria?: any;
    constructor(type: new () => TModel, keys?: any, criteria?: any, correlationId?: string);
}
/**
 * Handles a successful response for loading an entity
 * HTTP GET /entity/:id
 *
 * @param type - The entity model decorated with @Entity
 * @param entity - The entity that was loaded
 * @param keys - (optional) The keys of the entity you loaded
 * @param criteria - (optional) The custom criteria from the initial load action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load action
 */
declare class LoadSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    keys?: any;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, keys?: any, criteria?: any, correlationId?: string);
}
/**
 * Handles an error response when loading an entity
 * HTTP GET /entity/:id
 *
 * @param type - The entity model decorated with @Entity
 * @param error - The error object that was thrown
 * @param keys - The keys of the entity you loaded
 * @param criteria - (optional) The custom criteria from the initial load action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load action
 */
declare class LoadFailure<TModel> extends EntityAction<TModel> {
    error: any;
    keys?: any;
    criteria?: any;
    constructor(type: new () => TModel, error: any, keys?: any, criteria?: any, correlationId?: string);
}

/**
 * Loads all instances of an entity if necessary
 * HTTP GET /entity
 *
 * @remarks:
 * This action will only load the entity if there is no previous loadedAt date or any entities in state
 * This is an alternative initiation action that will ultimately result in Load being dispatched
 *
 * @param type - The entity model decorated with @Entity
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadAllIfNecessary<TModel> extends EntityAction<TModel> {
    maxAge?: number;
    criteria?: any;
    constructor(type: new () => TModel, maxAge?: number, criteria?: any, correlationId?: string);
}
/**
 * Loads all instances of an entity
 * HTTP GET /entity
 *
 * @remarks:
 * Replaces all entities for this model in state.
 *
 * @param type - The entity model decorated with @Entity
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadAll<TModel> extends EntityAction<TModel> {
    criteria?: any;
    constructor(type: new () => TModel, criteria?: any, correlationId?: string);
}
/**
 * Handles a successful response for loading all entities
 * HTTP GET /entity
 *
 * @param type - The entity model decorated with @Entity
 * @param entities - The entities that were loaded
 * @param criteria - (optional) The custom criteria from the initial load all action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load all action
 */
declare class LoadAllSuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
/**
 * Handles an error response when loading all entities
 * HTTP GET /entity
 *
 * @param type - The entity model decorated with @Entity
 * @param error - (optional) The error object that was thrown
 * @param criteria - (optional) The custom criteria from the initial load all action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load all action
 */
declare class LoadAllFailure<TModel> extends EntityAction<TModel> {
    error: any;
    criteria?: any;
    constructor(type: new () => TModel, error: any, criteria?: any, correlationId?: string);
}

/**
 * Loads all instances of an entity if necessary
 * HTTP GET /entity
 *
 * @remarks:
 * This action will only load the entity if there is no previous loadedAt date or any entities in state
 * This is an alternative initiation action that will ultimately result in Load being dispatched
 *
 * @param type - The entity model decorated with @Entity
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadManyIfNecessary<TModel> extends EntityAction<TModel> {
    maxAge?: number;
    criteria?: any;
    constructor(type: new () => TModel, maxAge?: number, criteria?: any, correlationId?: string);
}
/**
 * Loads many instances of an entity
 * HTTP GET /entity
 *
 * @remarks:
 * Replaces many entities for this model in state. Loaded entities will be merged into state, updating
 * existing entities (by key) or adding new entities (key not found in state).
 *
 * @param type - The entity model decorated with @Entity
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadMany<TModel> extends EntityAction<TModel> {
    criteria?: any;
    constructor(type: new () => TModel, criteria?: any, correlationId?: string);
}
/**
 * Handles a successful response for loading many entities
 * HTTP GET /entity
 *
 * @param type - The entity model decorated with @Entity
 * @param entities - The entities that were loaded
 * @param criteria - (optional) The custom criteria from the initial load many action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load many action
 */
declare class LoadManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
/**
 * Handles an error response when loading many entities
 * HTTP GET /entity
 *
 * @param type - The entity model decorated with @Entity
 * @param error - (optional) The error object that was thrown
 * @param criteria - (optional) The custom criteria from the initial load many action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load many action
 */
declare class LoadManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    criteria?: any;
    constructor(type: new () => TModel, error: any, criteria?: any, correlationId?: string);
}

/**
 * Loads instances of a page of entities if necessary
 * HTTP GET /entity?page&size (etc.)
 *
 * @remarks:
 * This action will only load the entity if there is no previous loadedAt date or entities in state,
 * or if the current page information for entities in state does not match the page being loaded
 * This is an alternative initiation action that will ultimately result in Load being dispatched
 *
 * @param type - The entity model decorated with @Entity
 * @param page - The information about the page to load
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadPageIfNecessary<TModel> extends EntityAction<TModel> {
    page: Page;
    maxAge?: number;
    criteria?: any;
    constructor(type: new () => TModel, page: Page, maxAge?: number, criteria?: any, correlationId?: string);
}
/**
 * Loads a single page of an entity
 * HTTP GET /entity?page&size (etc.)
 *
 * @remarks
 * The loaded page of entities will replace all entities for this model in state
 * Will update the current page info in state
 *
 * @param type - The entity model decorated with @Entity
 * @param page - The information about the page to load
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadPage<TModel> extends EntityAction<TModel> {
    page: Page;
    criteria?: any;
    constructor(type: new () => TModel, page: Page, criteria?: any, correlationId?: string);
}
/**
 * Handles a successful response for loading a page of entities
 * HTTP GET /entity?page&size (etc.)
 *
 * @param type - The entity model decorated with @Entity
 * @param entities - The entities that were loaded
 * @param pageInfo - The information about the page loaded
 * @param criteria - (optional) The custom criteria from the initial load page action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load page action
 */
declare class LoadPageSuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    pageInfo: IPageInfo;
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], pageInfo: IPageInfo, criteria?: any, correlationId?: string);
}
/**
 * Handles an error response when loading a page of entities
 * HTTP GET /entity?page&size (etc.)
 *
 * @param type - The entity model decorated with @Entity
 * @param error - The error object that was thrown
 * @param page - The page you tried to load
 * @param criteria - (optional) The custom criteria from the initial load page action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load page action
 */
declare class LoadPageFailure<TModel> extends EntityAction<TModel> {
    error: any;
    page: Page;
    criteria?: any;
    constructor(type: new () => TModel, error: any, page: Page, criteria?: any, correlationId?: string);
}

/**
 * Loads instances of a range of entities if necessary
 * HTTP GET /entity?start&end|first&last|skip&take (etc.)
 *
 * @remarks:
 * This action will only load the entity if there is no previous loadedAt date or entities in state,
 * or if the current range information for entities in state does not intersect the range being loaded
 * This is an alternative initiation action that will ultimately result in Load being dispatched
 *
 * @param type - The entity model decorated with @Entity
 * @param range - The information about the range to load
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadRangeIfNecessary<TModel> extends EntityAction<TModel> {
    range: Range;
    maxAge?: number;
    criteria?: any;
    constructor(type: new () => TModel, range: Range, maxAge?: number, criteria?: any, correlationId?: string);
}
/**
 * Loads instances of a range of entities
 * HTTP GET /entity?start&end|first&last|skip&take (etc.)
 *
 * @remarks:
 * The loaded entities will be added to any range of entities already in state
 * Will update the current range info in state
 *
 * @param type - The entity model decorated with @Entity
 * @param range - The information about the range to load
 * @param maxAge - (optional) The max age of the entity, after which load will be performed regardless
 * @param criteria - (optional) The custom criteria for this action
 * @param correlationId - (optional) A custom correlation id for this action; Use to correlate subsequent result actions
 */
declare class LoadRange<TModel> extends EntityAction<TModel> {
    range: Range;
    criteria?: any;
    constructor(type: new () => TModel, range: Range, criteria?: any, correlationId?: string);
}
/**
 * Handles a successful response for loading a range of entities
 * HTTP GET /entity?start&end|first&last|skip&take (etc.)
 *
 * @param type - The entity model decorated with @Entity
 * @param entities - The entities that were loaded
 * @param rangeInfo - The information about the range loaded
 * @param criteria - (optional) The custom criteria from the initial load range action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load range action
 */
declare class LoadRangeSuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    rangeInfo: IRangeInfo;
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], rangeInfo: IRangeInfo, criteria?: any, correlationId?: string);
}
/**
 * Handles an error response when loading a page of entities
 * HTTP GET /entity?start&end|first&last|skip&take (etc.)
 *
 * @param type - The entity model decorated with @Entity
 * @param error - The error object that was thrown
 * @param range - The range you tried to load
 * @param criteria - (optional) The custom criteria from the initial load range action
 * @param correlationId - (optional) The correlationId for this action; correlates to initial load range action
 */
declare class LoadRangeFailure<TModel> extends EntityAction<TModel> {
    error: any;
    range: Range;
    criteria?: any;
    constructor(type: new () => TModel, error: any, range: Range, criteria?: any, correlationId?: string);
}

/**
 * Replaces a single entity, corresponding to HTTP PUT operation.
 *
 * PUT: Replace the entity with the one supplied in the request
 */
declare class Replace<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class ReplaceSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class ReplaceFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, error: any, entity: TModel, criteria?: any, correlationId?: string);
}
/**
 * Replaces many entities, corresponding to HTTP PUT operation.
 *
 * PUT: Replace the entities with the ones supplied in the request
 */
declare class ReplaceMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class ReplaceManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class ReplaceManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, entities: TModel[], criteria?: any, correlationId?: string);
}

/**
 * Selects a single entity in the store by the entity model
 */
declare class Select<TModel> extends EntityAction<TModel> {
    entity: TModel;
    constructor(type: new () => TModel, entity: TModel, correlationId?: string);
}
/**
 * Selects a single entity in the store by the entity key
 */
declare class SelectByKey<TModel> extends EntityAction<TModel> {
    entityKey: EntityIdentity;
    constructor(type: new () => TModel, entityKey: EntityIdentity, correlationId?: string);
}
/**
 * Selects many entities in the store by the entity models
 */
declare class SelectMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    constructor(type: new () => TModel, entities: TModel[], correlationId?: string);
}
/**
 * Selects more entities in the store by the entity models
 */
declare class SelectMore<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    constructor(type: new () => TModel, entities: TModel[], correlationId?: string);
}
/**
 * Selects many entities in the store by the entity keys
 */
declare class SelectManyByKeys<TModel> extends EntityAction<TModel> {
    entitiesKeys: EntityIdentity[];
    constructor(type: new () => TModel, entitiesKeys: EntityIdentity[], correlationId?: string);
}
/**
 * Selects more entities in the store by the entity keys
 */
declare class SelectMoreByKeys<TModel> extends EntityAction<TModel> {
    entitiesKeys: EntityIdentity[];
    constructor(type: new () => TModel, entitiesKeys: EntityIdentity[], correlationId?: string);
}
/**
 * Indicates the selection of a single entity in the store
 */
declare class Selected<TModel> extends EntityAction<TModel> {
    entity: TModel | EntityIdentity;
    constructor(type: new () => TModel, entity: TModel | EntityIdentity, correlationId?: string);
}
/**
 * Indicates the selection of many entities in the store
 */
declare class SelectedMany<TModel> extends EntityAction<TModel> {
    entities: Array<TModel | EntityIdentity>;
    constructor(type: new () => TModel, entities: Array<TModel | EntityIdentity>, correlationId?: string);
}
/**
 * Indicates the selection of more entities in the store
 */
declare class SelectedMore<TModel> extends EntityAction<TModel> {
    entities: Array<TModel | EntityIdentity>;
    constructor(type: new () => TModel, entities: Array<TModel | EntityIdentity>, correlationId?: string);
}

/**
 * Updates a single entity, corresponding to HTTP PATCH operation.
 *
 * PATCH: Update just the supplied attributes of the entity
 */
declare class Update<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class UpdateSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class UpdateFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, error: any, entity: TModel, criteria?: any, correlationId?: string);
}
/**
 * Updates many entities, corresponding to HTTP PATCH operation.
 *
 * PATCH: Update just the supplied attributes of the entities
 */
declare class UpdateMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class UpdateManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class UpdateManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, entities: TModel[], criteria?: any, correlationId?: string);
}

/**
 * Updates or inserts a single entity, corresponding to HTTP PUT or POST operation.
 *
 */
declare class Upsert<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class UpsertSuccess<TModel> extends EntityAction<TModel> {
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, entity: TModel, criteria?: any, correlationId?: string);
}
declare class UpsertFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entity: TModel;
    criteria?: any;
    constructor(type: new () => TModel, error: any, entity: TModel, criteria?: any, correlationId?: string);
}
/**
 * Updates or inserts many entities, corresponding to HTTP PUT or POST operation.
 *
 */
declare class UpsertMany<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class UpsertManySuccess<TModel> extends EntityAction<TModel> {
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, entities: TModel[], criteria?: any, correlationId?: string);
}
declare class UpsertManyFailure<TModel> extends EntityAction<TModel> {
    error: any;
    entities: TModel[];
    criteria?: any;
    constructor(type: new () => TModel, error: any, entities: TModel[], criteria?: any, correlationId?: string);
}

interface CorrelatedProps {
    correlationId?: string;
}
interface StandardProps extends CorrelatedProps {
    criteria?: any;
}
declare const NAE_TYPE_ACTION_CACHE = "__nae_type_action_cache";

interface CreateProps<TModel> extends StandardProps {
    entity: TModel;
}
interface CreateFailureProps<TModel> extends StandardProps {
    error: any;
    entity: TModel;
}
interface CreateManyProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface CreateManyFailureProps<TModel> extends StandardProps {
    error: any;
    entities: TModel[];
}

interface DeleteByKeyProps<TModel> extends StandardProps {
    key: EntityIdentity;
}
interface DeleteByKeyFailureProps<TModel> extends StandardProps {
    error: any;
    key: EntityIdentity;
}
interface DeleteManyByKeysProps<TModel> extends StandardProps {
    keys: EntityIdentity[];
}
interface DeleteManyByKeysFailureProps<TModel> extends StandardProps {
    error: any;
    keys: EntityIdentity[];
}

interface DeleteProps<TModel> extends StandardProps {
    entity: TModel;
}
interface DeleteFailureProps<TModel> extends StandardProps {
    error: any;
    entity: TModel;
}
interface DeleteManyProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface DeleteManyFailureProps<TModel> extends StandardProps {
    error: any;
    entities: TModel[];
}

interface DeselectManyProps<TModel> extends CorrelatedProps {
    entities: TModel[];
}
interface DeselectManyByKeysProps extends CorrelatedProps {
    keys: EntityIdentity[];
}
interface DeselectedManyProps<TModel> extends CorrelatedProps {
    entities: Array<TModel | EntityIdentity>;
}

interface EditNewProps<TModel> extends CorrelatedProps {
    entity?: Partial<TModel>;
}
interface EditProps<TModel> extends CorrelatedProps {
    entity: Partial<TModel>;
}
interface EditByKeyProps extends CorrelatedProps {
    key: EntityIdentity;
}

interface LoadAllIfNecessaryProps extends StandardProps {
    maxAge?: number;
}
interface LoadAllSuccessProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface LoadAllFailureProps<TModel> extends StandardProps {
    error: any;
}

interface LoadProps extends StandardProps {
    keys?: any;
}
interface LoadIfNecessaryProps extends LoadProps {
    maxAge?: number;
}
interface LoadSuccessProps<TModel> extends LoadProps {
    entity: TModel;
}
interface LoadFailureProps<TModel> extends LoadProps {
    error: any;
}

interface LoadManyIfNecessaryProps extends StandardProps {
    maxAge?: number;
}
interface LoadManySuccessProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface LoadManyFailureProps<TModel> extends StandardProps {
    error: any;
}

interface LoadPageProps extends StandardProps {
    page: Page;
}
interface LoadPageIfNecessaryProps extends LoadPageProps {
    maxAge?: number;
}
interface LoadPageSuccessProps<TModel> extends StandardProps {
    entities: TModel[];
    pageInfo: IPageInfo;
}
interface LoadPageFailureProps<TModel> extends StandardProps {
    error: any;
    page: Page;
}

interface LoadRangeProps extends StandardProps {
    range: Range;
}
interface LoadRangeIfNecessaryProps extends LoadRangeProps {
    maxAge?: number;
}
interface LoadRangeSuccessProps<TModel> extends StandardProps {
    entities: TModel[];
    rangeInfo: IRangeInfo;
}
interface LoadRangeFailureProps<TModel> extends StandardProps {
    error: any;
    range: Range;
}

interface ReplaceProps<TModel> extends StandardProps {
    entity: TModel;
}
interface ReplaceFailureProps<TModel> extends StandardProps {
    error: any;
    entity: TModel;
}
interface ReplaceManyProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface ReplaceManyFailureProps<TModel> extends StandardProps {
    error: any;
    entities: TModel[];
}

interface SelectProps<TModel> extends CorrelatedProps {
    entity: TModel;
}
interface SelectByKeyProps extends CorrelatedProps {
    key: EntityIdentity;
}
interface SelectManyProps<TModel> extends CorrelatedProps {
    entities: TModel[];
}
interface SelectManyByKeysProps extends CorrelatedProps {
    keys: EntityIdentity[];
}
interface SelectedManyProps<TModel> extends CorrelatedProps {
    entities: Array<TModel | EntityIdentity>;
}

interface UpdateProps<TModel> extends StandardProps {
    entity: TModel;
}
interface UpdateFailureProps<TModel> extends StandardProps {
    error: any;
    entity: TModel;
}
interface UpdateManyProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface UpdateManyFailureProps<TModel> extends StandardProps {
    error: any;
    entities: TModel[];
}

interface UpsertProps<TModel> extends StandardProps {
    entity: TModel;
}
interface UpsertFailureProps<TModel> extends StandardProps {
    error: any;
    entity: TModel;
}
interface UpsertManyProps<TModel> extends StandardProps {
    entities: TModel[];
}
interface UpsertManyFailureProps<TModel> extends StandardProps {
    error: any;
    entities: TModel[];
}

interface IActionMap<TModel> {
    loadIfNecessary: ActionCreator<string, (props?: LoadIfNecessaryProps) => LoadIfNecessary<TModel>>;
    load: ActionCreator<string, (props?: LoadProps) => Load<TModel>>;
    loadSuccess: ActionCreator<string, (props: LoadSuccessProps<TModel>) => LoadSuccess<TModel>>;
    loadFailure: ActionCreator<string, (props: LoadFailureProps<TModel>) => LoadFailure<TModel>>;
    loadAllIfNecessary: ActionCreator<string, (props?: LoadAllIfNecessaryProps) => LoadAllIfNecessary<TModel>>;
    loadAll: ActionCreator<string, (props?: StandardProps) => LoadAll<TModel>>;
    loadAllSuccess: ActionCreator<string, (props: LoadAllSuccessProps<TModel>) => LoadAllSuccess<TModel>>;
    loadAllFailure: ActionCreator<string, (props: LoadAllFailureProps<TModel>) => LoadAllFailure<TModel>>;
    loadManyIfNecessary: ActionCreator<string, (props?: LoadManyIfNecessaryProps) => LoadManyIfNecessary<TModel>>;
    loadMany: ActionCreator<string, (props?: StandardProps) => LoadMany<TModel>>;
    loadManySuccess: ActionCreator<string, (props: LoadManySuccessProps<TModel>) => LoadManySuccess<TModel>>;
    loadManyFailure: ActionCreator<string, (props: LoadManyFailureProps<TModel>) => LoadManyFailure<TModel>>;
    loadPageIfNecessary: ActionCreator<string, (props: LoadPageIfNecessaryProps) => LoadPageIfNecessary<TModel>>;
    loadPage: ActionCreator<string, (props: LoadPageProps) => LoadPage<TModel>>;
    loadPageSuccess: ActionCreator<string, (props: LoadPageSuccessProps<TModel>) => LoadPageSuccess<TModel>>;
    loadPageFailure: ActionCreator<string, (props: LoadPageFailureProps<TModel>) => LoadPageFailure<TModel>>;
    loadRangeIfNecessary: ActionCreator<string, (props: LoadRangeIfNecessaryProps) => LoadRangeIfNecessary<TModel>>;
    loadRange: ActionCreator<string, (props: LoadRangeProps) => LoadRange<TModel>>;
    loadRangeSuccess: ActionCreator<string, (props: LoadRangeSuccessProps<TModel>) => LoadRangeSuccess<TModel>>;
    loadRangeFailure: ActionCreator<string, (props: LoadRangeFailureProps<TModel>) => LoadRangeFailure<TModel>>;
    create: ActionCreator<string, (props: CreateProps<TModel>) => Create<TModel>>;
    createSuccess: ActionCreator<string, (props: CreateProps<TModel>) => CreateSuccess<TModel>>;
    createFailure: ActionCreator<string, (props: CreateFailureProps<TModel>) => CreateFailure<TModel>>;
    createMany: ActionCreator<string, (props: CreateManyProps<TModel>) => CreateMany<TModel>>;
    createManySuccess: ActionCreator<string, (props: CreateManyProps<TModel>) => CreateManySuccess<TModel>>;
    createManyFailure: ActionCreator<string, (props: CreateManyFailureProps<TModel>) => CreateManyFailure<TModel>>;
    update: ActionCreator<string, (props: UpdateProps<TModel>) => Update<TModel>>;
    updateSuccess: ActionCreator<string, (props: UpdateProps<TModel>) => UpdateSuccess<TModel>>;
    updateFailure: ActionCreator<string, (props: UpdateFailureProps<TModel>) => UpdateFailure<TModel>>;
    updateMany: ActionCreator<string, (props: UpdateManyProps<TModel>) => UpdateMany<TModel>>;
    updateManySuccess: ActionCreator<string, (props: UpdateManyProps<TModel>) => UpdateManySuccess<TModel>>;
    updateManyFailure: ActionCreator<string, (props: UpdateManyFailureProps<TModel>) => UpdateManyFailure<TModel>>;
    upsert: ActionCreator<string, (props: UpsertProps<TModel>) => Upsert<TModel>>;
    upsertSuccess: ActionCreator<string, (props: UpsertProps<TModel>) => UpsertSuccess<TModel>>;
    upsertFailure: ActionCreator<string, (props: UpsertFailureProps<TModel>) => UpsertFailure<TModel>>;
    upsertMany: ActionCreator<string, (props: UpsertManyProps<TModel>) => UpsertMany<TModel>>;
    upsertManySuccess: ActionCreator<string, (props: UpsertManyProps<TModel>) => UpsertManySuccess<TModel>>;
    upsertManyFailure: ActionCreator<string, (props: UpsertManyFailureProps<TModel>) => UpsertManyFailure<TModel>>;
    replace: ActionCreator<string, (props: ReplaceProps<TModel>) => Replace<TModel>>;
    replaceSuccess: ActionCreator<string, (props: ReplaceProps<TModel>) => ReplaceSuccess<TModel>>;
    replaceFailure: ActionCreator<string, (props: ReplaceFailureProps<TModel>) => ReplaceFailure<TModel>>;
    replaceMany: ActionCreator<string, (props: ReplaceManyProps<TModel>) => ReplaceMany<TModel>>;
    replaceManySuccess: ActionCreator<string, (props: ReplaceManyProps<TModel>) => ReplaceManySuccess<TModel>>;
    replaceManyFailure: ActionCreator<string, (props: ReplaceManyFailureProps<TModel>) => ReplaceManyFailure<TModel>>;
    delete: ActionCreator<string, (props: DeleteProps<TModel>) => Delete<TModel>>;
    deleteSuccess: ActionCreator<string, (props: DeleteProps<TModel>) => DeleteSuccess<TModel>>;
    deleteFailure: ActionCreator<string, (props: DeleteFailureProps<TModel>) => DeleteFailure<TModel>>;
    deleteMany: ActionCreator<string, (props: DeleteManyProps<TModel>) => DeleteMany<TModel>>;
    deleteManySuccess: ActionCreator<string, (props: DeleteManyProps<TModel>) => DeleteManySuccess<TModel>>;
    deleteManyFailure: ActionCreator<string, (props: DeleteManyFailureProps<TModel>) => DeleteManyFailure<TModel>>;
    deleteByKey: ActionCreator<string, (props: DeleteByKeyProps<TModel>) => DeleteByKey<TModel>>;
    deleteByKeySuccess: ActionCreator<string, (props: DeleteByKeyProps<TModel>) => DeleteByKeySuccess<TModel>>;
    deleteByKeyFailure: ActionCreator<string, (props: DeleteByKeyFailureProps<TModel>) => DeleteByKeyFailure<TModel>>;
    deleteManyByKeys: ActionCreator<string, (props: DeleteManyByKeysProps<TModel>) => DeleteManyByKeys<TModel>>;
    deleteManyByKeysSuccess: ActionCreator<string, (props: DeleteManyByKeysProps<TModel>) => DeleteManyByKeysSuccess<TModel>>;
    deleteManyByKeysFailure: ActionCreator<string, (props: DeleteManyByKeysFailureProps<TModel>) => DeleteManyByKeysFailure<TModel>>;
    clear: ActionCreator<string, (props?: CorrelatedProps) => Clear<TModel>>;
    deselect: ActionCreator<string, (props?: CorrelatedProps) => Deselect<TModel>>;
    deselectMany: ActionCreator<string, (props: DeselectManyProps<TModel>) => DeselectMany<TModel>>;
    deselectManyByKeys: ActionCreator<string, (props: DeselectManyByKeysProps) => DeselectManyByKeys<TModel>>;
    deselectAll: ActionCreator<string, (props?: CorrelatedProps) => DeselectAll<TModel>>;
    deselected: ActionCreator<string, (props?: CorrelatedProps) => Deselected<TModel>>;
    deselectedMany: ActionCreator<string, (props: DeselectedManyProps<TModel>) => DeselectedMany<TModel>>;
    select: ActionCreator<string, (props: SelectProps<TModel>) => Select<TModel>>;
    selectByKey: ActionCreator<string, (props: SelectByKeyProps) => SelectByKey<TModel>>;
    selectMany: ActionCreator<string, (props: SelectManyProps<TModel>) => SelectMany<TModel>>;
    selectMore: ActionCreator<string, (props: SelectManyProps<TModel>) => SelectMore<TModel>>;
    selectManyByKeys: ActionCreator<string, (props: SelectManyByKeysProps) => SelectManyByKeys<TModel>>;
    selectMoreByKeys: ActionCreator<string, (props: SelectManyByKeysProps) => SelectMoreByKeys<TModel>>;
    selected: ActionCreator<string, (props?: CorrelatedProps) => Selected<TModel>>;
    selectedMany: ActionCreator<string, (props: SelectedManyProps<TModel>) => SelectedMany<TModel>>;
    selectedMore: ActionCreator<string, (props: SelectedManyProps<TModel>) => SelectedMore<TModel>>;
    editNew: ActionCreator<string, (props: EditNewProps<TModel>) => EditNew<TModel>>;
    edit: ActionCreator<string, (props: EditProps<TModel>) => Edit<TModel>>;
    editByKey: ActionCreator<string, (props: EditByKeyProps) => EditByKey<TModel>>;
    edited: ActionCreator<string, (props: EditProps<TModel>) => Edited<TModel>>;
    editedByKey: ActionCreator<string, (props: EditByKeyProps) => EditedByKey<TModel>>;
    change: ActionCreator<string, (props: EditProps<TModel>) => Change<TModel>>;
    changed: ActionCreator<string, (props: EditProps<TModel>) => Changed<TModel>>;
    endEdit: ActionCreator<string, (props?: CorrelatedProps) => EndEdit<TModel>>;
    editEnded: ActionCreator<string, (props?: CorrelatedProps) => EditEnded<TModel>>;
}

interface IEntityFacadeBase<TModel> {
    /** @deprecated Use the empty constructor instead. The model type will be provided by `buildState`, and the store by `provideStore` or `withCustomStore`. */
    new (type: new () => TModel, store: Store<any>): IEntityFacade<TModel>;
    new (): IEntityFacade<TModel>;
}
/**
 * The definition of an Auto-Entity facade class
 */
interface IEntityFacade<TModel> {
    readonly modelType: TNew<TModel>;
    readonly store: Store<any>;
    all$: Observable<TModel[]>;
    sorted$: Observable<TModel[]>;
    entities$: Observable<IEntityDictionary<TModel>>;
    ids$: Observable<EntityIdentity[]>;
    total$: Observable<number>;
    hasEntities$: Observable<boolean>;
    hasNoEntities$: Observable<boolean>;
    current$: Observable<TModel>;
    currentKey$: Observable<EntityIdentity>;
    currentSet$: Observable<TModel[]>;
    currentSetKeys$: Observable<EntityIdentity[]>;
    edited$: Observable<Partial<TModel>>;
    isDirty$: Observable<boolean>;
    currentPage$: Observable<Page>;
    currentRange$: Observable<Range>;
    totalPageable$: Observable<number>;
    hasBeenLoaded$: Observable<boolean>;
    loadWasAttempted$: Observable<boolean>;
    isLoading$: Observable<boolean>;
    isSaving$: Observable<boolean>;
    isDeleting$: Observable<boolean>;
    loadedAt$: Observable<Date>;
    savedAt$: Observable<Date>;
    createdAt$: Observable<Date>;
    updatedAt$: Observable<Date>;
    replacedAt$: Observable<Date>;
    deletedAt$: Observable<Date>;
    all: Signal<TModel[]>;
    sorted: Signal<TModel[]>;
    entities: Signal<IEntityDictionary<TModel>>;
    ids: Signal<EntityIdentity[]>;
    total: Signal<number>;
    hasEntities: Signal<boolean>;
    hasNoEntities: Signal<boolean>;
    current: Signal<TModel>;
    currentKey: Signal<EntityIdentity>;
    currentSet: Signal<TModel[]>;
    currentSetKeys: Signal<EntityIdentity[]>;
    edited: Signal<Partial<TModel>>;
    isDirty: Signal<boolean>;
    currentPage: Signal<Page>;
    currentRange: Signal<Range>;
    totalPageable: Signal<number>;
    hasBeenLoaded: Signal<boolean>;
    loadWasAttempted: Signal<boolean>;
    isLoading: Signal<boolean>;
    isSaving: Signal<boolean>;
    isDeleting: Signal<boolean>;
    loadedAt: Signal<Date>;
    savedAt: Signal<Date>;
    createdAt: Signal<Date>;
    updatedAt: Signal<Date>;
    replacedAt: Signal<Date>;
    deletedAt: Signal<Date>;
    select(entity: TModel, correlationId?: string): string;
    selectByKey(key: EntityIdentity, correlationId?: string): string;
    selectMany(entities: TModel[], correlationId?: string): string;
    selectMore(entities: TModel[], correlationId?: string): string;
    selectManyByKeys(keys: EntityIdentity[], correlationId?: string): string;
    selectMoreByKeys(keys: EntityIdentity[], correlationId?: string): string;
    deselect(correlationId?: string): string;
    deselectMany(entities: TModel[], correlationId?: string): string;
    deselectManyByKeys(keys: EntityIdentity[], correlationId?: string): string;
    deselectAll(correlationId?: string): string;
    editNew(entity?: Partial<TModel>, correlationId?: string): string;
    edit(entity: Partial<TModel>, correlationId?: string): string;
    editByKey(key: EntityIdentity, correlationId?: string): string;
    change(entity: Partial<TModel>, correlationId?: string): string;
    endEdit(correlationId?: string): string;
    load(keys?: any, criteria?: any, correlationId?: string): string;
    loadIfNecessary(keys?: any, criteria?: any, maxAge?: number, correlationId?: string): string;
    loadMany(criteria?: any, correlationId?: string): string;
    loadManyIfNecessary(criteria?: any, maxAge?: number, correlationId?: string): string;
    loadAll(criteria?: any, correlationId?: string): string;
    loadAllIfNecessary(criteria?: any, maxAge?: number, correlationId?: string): string;
    loadPage(page: Page, criteria?: any, correlationId?: string): string;
    loadPageIfNecessary(page: Page, criteria?: any, maxAge?: number, correlationId?: string): string;
    loadRange(range: Range, criteria?: any, correlationId?: string): string;
    loadRangeIfNecessary(range: Range, criteria?: any, maxAge?: number, correlationId?: string): string;
    create(entity: TModel, criteria?: any, correlationId?: string): string;
    createMany(entities: TModel[], criteria?: any, correlationId?: string): string;
    update(entity: TModel, criteria?: any, correlationId?: string): string;
    updateMany(entities: TModel[], criteria?: any, correlationId?: string): string;
    upsert(entity: TModel, criteria?: any, correlationId?: string): string;
    upsertMany(entities: TModel[], criteria?: any, correlationId?: string): string;
    replace(entity: TModel, criteria?: any, correlationId?: string): string;
    replaceMany(entities: TModel[], criteria?: any, correlationId?: string): string;
    delete(entity: TModel, criteria?: any, correlationId?: string): string;
    deleteMany(entities: TModel[], criteria?: any, correlationId?: string): string;
    deleteByKey(key: EntityIdentity, criteria?: any, correlationId?: string): string;
    deleteManyByKeys(keys: EntityIdentity[], criteria?: any, correlationId?: string): string;
    clear(correlationId?: string): string;
}

/**
 * Structure of a Selector Map defining all the selectors that may
 * be used to retrieve state managed by Auto-Entity
 */
interface ISelectorMap<TParentState, TModel> {
    selectIds: MemoizedSelector<object | TParentState, EntityIdentity[]>;
    selectEntities: MemoizedSelector<object | TParentState, IEntityDictionary<TModel>>;
    selectAll: MemoizedSelector<object | TParentState, TModel[]>;
    selectAllSorted: MemoizedSelector<object | TParentState, TModel[]>;
    selectTotal: MemoizedSelector<object | TParentState, number>;
    selectHasEntities: MemoizedSelector<object | TParentState, boolean>;
    selectHasNoEntities: MemoizedSelector<object | TParentState, boolean>;
    selectCurrentEntity: MemoizedSelector<object | TParentState, TModel | undefined>;
    selectCurrentEntityKey: MemoizedSelector<object | TParentState, EntityIdentity | undefined>;
    selectCurrentEntities: MemoizedSelector<object | TParentState, TModel[]>;
    selectCurrentEntitiesKeys: MemoizedSelector<object | TParentState, EntityIdentity[]>;
    selectEditedEntity: MemoizedSelector<object | TParentState, Partial<TModel> | undefined>;
    selectIsDirty: MemoizedSelector<object | TParentState, boolean>;
    selectCurrentPage: MemoizedSelector<object | TParentState, Page | undefined>;
    selectCurrentRange: MemoizedSelector<object | TParentState, Range | undefined>;
    selectTotalPageable: MemoizedSelector<object | TParentState, number>;
    selectHasBeenLoaded: MemoizedSelector<object | TParentState, boolean>;
    selectLoadWasAttempted: MemoizedSelector<object | TParentState, boolean>;
    selectIsLoading: MemoizedSelector<object | TParentState, boolean>;
    selectIsSaving: MemoizedSelector<object | TParentState, boolean>;
    selectIsDeleting: MemoizedSelector<object | TParentState, boolean>;
    selectLoadedAt: MemoizedSelector<object | TParentState, Date | undefined>;
    selectSavedAt: MemoizedSelector<object | TParentState, Date | undefined>;
    selectCreatedAt: MemoizedSelector<object | TParentState, Date | undefined>;
    selectUpdatedAt: MemoizedSelector<object | TParentState, Date | undefined>;
    selectReplacedAt: MemoizedSelector<object | TParentState, Date | undefined>;
    selectDeletedAt: MemoizedSelector<object | TParentState, Date | undefined>;
}

/**
 * Structure of the model state built by the buildState() function
 */
interface IModelState<TParentState, TState, TModel, TExtra> {
    initialState: TState & TExtra;
    actions: IActionMap<TModel>;
    selectors: ISelectorMap<TParentState, TModel>;
    reducer: (state: TState & TExtra) => IEntityState<TModel> & TExtra;
    facade: IEntityFacadeBase<TModel>;
    entityState: ((state: TParentState) => TState & TExtra) | MemoizedSelector<TParentState, TState & TExtra>;
    makeEntity: (obj: any) => TModel;
}
/**
 * The basic structure of a class for an entity
 */
type IModelClass<TModel> = new () => TModel;

/**
 * Builds a new facade class for the specified entity model and parent state.
 * @param selectors - the selector map for the specified entity
 * @param Type - the constructor for the specified entity
 */
declare const buildFacade: <TModel, TParentState>(selectors: ISelectorMap<TParentState, TModel>, Type: TNew<TModel>) => IEntityFacadeBase<TModel>;

declare const buildActionMap: <TModel>(Type: TNew<TModel>) => IActionMap<TModel>;

declare const buildSelectorMap: <TParentState, TState extends IEntityState<TModel>, TModel, TExtra>(getState: Selector<TParentState, TState & TExtra> | MemoizedSelector<object | TParentState, TState & TExtra>, type: IModelClass<TModel>) => ISelectorMap<TParentState, TModel>;

/**
 * Builds the initial Ngrx state for an entity
 *
 * @param type - the entity class
 * @param extraInitialState - the (optional) initial state
 */
declare const buildState: <TState extends IEntityState<TModel>, TParentState, TModel, TExtra>(type: IModelClass<TModel>, extraInitialState?: TExtra) => IModelState<TParentState, TState, TModel, TExtra>;
/**
 * Builds the Ngrx state for an entity that is part of a feature module
 *
 * @param type the entity class
 * @param featureStateName the name of the feature state
 * @param selectParentState a selector for the entity's parent state
 * @param extraInitialState the (optional) initial feature state
 */
declare const buildFeatureState: <TState extends IEntityState<TModel>, TParentState, TModel, TExtra>(type: IModelClass<TModel>, featureStateName: NonNullable<string>, selectParentState: MemoizedSelector<object, TParentState>, extraInitialState?: TExtra) => IModelState<TParentState, TState, TModel, TExtra>;

/**
 * Operator to filter actions by an entity action type or multiple action types.
 *
 * @param allowedActionTypes One or more action type string constants
 */
declare function ofEntityAction<T extends IEntityAction>(...allowedActionTypes: EntityActionTypes[]): OperatorFunction<Action, T>;
/**
 * Operator to filter actions by an entity and action type or multiple action types.
 *
 * @param entity The entity class
 * @param allowedActionTypes One or more action type string constants
 */
declare function ofEntityType<TModel, T extends EntityAction<TModel>>(entity: new () => TModel, ...allowedActionTypes: EntityActionTypes[]): OperatorFunction<Action, T>;
/**
 * Operator to filter many actions by entity type and entity action types.
 *
 * @param actions$ The NgRx effects Actions stream
 * @param entity The entity types to filter for
 * @param allowedActionTypes The entity actions to filter for
 */
declare function fromEntityActions<T extends EntityAction<any>>(actions$: Actions, entity: Array<new () => any>, ...allowedActionTypes: EntityActionTypes[]): Observable<Action>;

/**
 * Union of all known entity action types
 */
type EntityActions<TModel> = Load<TModel> | LoadIfNecessary<TModel> | LoadFailure<TModel> | LoadSuccess<TModel> | LoadMany<TModel> | LoadManyIfNecessary<TModel> | LoadManyFailure<TModel> | LoadManySuccess<TModel> | LoadAll<TModel> | LoadAllIfNecessary<TModel> | LoadAllFailure<TModel> | LoadAllSuccess<TModel> | LoadPage<TModel> | LoadPageIfNecessary<TModel> | LoadPageFailure<TModel> | LoadPageSuccess<TModel> | LoadRange<TModel> | LoadRangeIfNecessary<TModel> | LoadRangeFailure<TModel> | LoadRangeSuccess<TModel> | Create<TModel> | CreateFailure<TModel> | CreateSuccess<TModel> | CreateMany<TModel> | CreateManyFailure<TModel> | CreateManySuccess<TModel> | Update<TModel> | UpdateFailure<TModel> | UpdateSuccess<TModel> | UpdateMany<TModel> | UpdateManyFailure<TModel> | UpdateManySuccess<TModel> | Upsert<TModel> | UpsertFailure<TModel> | UpsertSuccess<TModel> | UpsertMany<TModel> | UpsertManyFailure<TModel> | UpsertManySuccess<TModel> | Replace<TModel> | ReplaceFailure<TModel> | ReplaceSuccess<TModel> | ReplaceMany<TModel> | ReplaceManyFailure<TModel> | ReplaceManySuccess<TModel> | Delete<TModel> | DeleteFailure<TModel> | DeleteSuccess<TModel> | DeleteMany<TModel> | DeleteManyFailure<TModel> | DeleteManySuccess<TModel> | DeleteByKey<TModel> | DeleteByKeyFailure<TModel> | DeleteByKeySuccess<TModel> | DeleteManyByKeys<TModel> | DeleteManyByKeysFailure<TModel> | DeleteManyByKeysSuccess<TModel> | Clear<TModel> | Select<TModel> | SelectByKey<TModel> | SelectMany<TModel> | SelectManyByKeys<TModel> | Selected<TModel> | SelectedMany<TModel> | Deselect<TModel> | DeselectAll<TModel> | DeselectMany<TModel> | DeselectManyByKeys<TModel> | Deselected<TModel> | DeselectedMany<TModel> | EditNew<TModel> | Edit<TModel> | EditByKey<TModel> | Edited<TModel> | EditedByKey<TModel> | Change<TModel> | Changed<TModel> | EndEdit<TModel> | EditEnded<TModel>;
declare const isEntityActionInstance: (action: IEntityAction) => boolean;

/**
 * Entity decorator for configuring each entity model.
 *
 * @param options - The configuration options to apply
 */
declare function Entity(options: IEntityOptions): any;
/**
 * Entity decorator for configuring each entity model.
 *
 * @param modelName - The model name option to apply
 * @param options - Additional configuration options to apply
 */
declare function Entity(modelName?: string, options?: Partial<IEntityOptions>): any;

/**
 * Used to designate the key property for the entity
 *
 * @param target the entity's class
 * @param keyName the key's name
 */
declare function Key(target: any, keyName: string | symbol): void;

declare const ENTITY_OPTS_PROP = "__nae_entity_opts";

declare const except: (effects?: any) => (...actions: EntityActionTypes[]) => IEffectExclusions;
declare const matching: (...actions: EntityActionTypes[]) => IEffectExclusions;
declare const all: Readonly<{
    except: (...actions: EntityActionTypes[]) => IEffectExclusions;
    "[Entity] (Generic) Select": true;
    "[Entity] (Generic) Select Many": true;
    "[Entity] (Generic) Select by Key": true;
    "[Entity] (Generic) Select Many by Keys": true;
    "[Entity] (Generic) Deselect": true;
    "[Entity] (Generic) Deselect of Many": true;
    "[Entity] (Generic) Deselect of Many by Keys": true;
    "[Entity] (Generic) Deselect of All": true;
    "[Entity] (Generic) Clear": true;
    "[Entity] (Generic) Create": true;
    "[Entity] (Generic) Create Many": true;
    "[Entity] (Generic) Update": true;
    "[Entity] (Generic) Update Many": true;
    "[Entity] (Generic) Upsert": true;
    "[Entity] (Generic) Upsert Many": true;
    "[Entity] (Generic) Replace": true;
    "[Entity] (Generic) Replace Many": true;
    "[Entity] (Generic) Delete": true;
    "[Entity] (Generic) Delete Many": true;
    "[Entity] (Generic) Delete by key": true;
    "[Entity] (Generic) Delete many by keys": true;
    "[Entity] (Generic) Load": true;
    "[Entity] (Generic) Load All": true;
    "[Entity] (Generic) Load Many": true;
    "[Entity] (Generic) Load Page": true;
    "[Entity] (Generic) Load Range": true;
}>;
declare const extra: Readonly<{
    except: (...actions: EntityActionTypes[]) => IEffectExclusions;
    "[Entity] (Generic) Select": true;
    "[Entity] (Generic) Select Many": true;
    "[Entity] (Generic) Select by Key": true;
    "[Entity] (Generic) Select Many by Keys": true;
    "[Entity] (Generic) Deselect": true;
    "[Entity] (Generic) Deselect of Many": true;
    "[Entity] (Generic) Deselect of Many by Keys": true;
    "[Entity] (Generic) Deselect of All": true;
    "[Entity] (Generic) Clear": true;
}>;
declare const loads: Readonly<{
    except: (...actions: EntityActionTypes[]) => IEffectExclusions;
    "[Entity] (Generic) Load": true;
    "[Entity] (Generic) Load All": true;
    "[Entity] (Generic) Load Many": true;
    "[Entity] (Generic) Load Page": true;
    "[Entity] (Generic) Load Range": true;
}>;
declare const curd: Readonly<{
    except: (...actions: EntityActionTypes[]) => IEffectExclusions;
    "[Entity] (Generic) Create": true;
    "[Entity] (Generic) Create Many": true;
    "[Entity] (Generic) Update": true;
    "[Entity] (Generic) Update Many": true;
    "[Entity] (Generic) Upsert": true;
    "[Entity] (Generic) Upsert Many": true;
    "[Entity] (Generic) Replace": true;
    "[Entity] (Generic) Replace Many": true;
    "[Entity] (Generic) Delete": true;
    "[Entity] (Generic) Delete Many": true;
    "[Entity] (Generic) Delete by key": true;
    "[Entity] (Generic) Delete many by keys": true;
}>;

declare const makeEntity: <TModel>(Type: TNew<TModel>) => (obj: any) => TModel;

declare const nameOfEntity: <TModel>(entityOrType: TNew<TModel> | TModel) => string | undefined;
declare const uriNameOfEntity: <TModel>(entityOrType: TNew<TModel> | TModel) => string | null | undefined;
declare const pluralNameOfEntity: <TModel>(entityOrType: TNew<TModel> | TModel) => string | null | undefined;
declare const stateNameOfEntity: <TModel>(entityOrType: TNew<TModel> | TModel) => string | null | undefined;
declare const entityComparer: <TModel>(entityOrType: TNew<TModel> | TModel | TModel[], name?: string) => EntityComparer | null | undefined;
declare const entityTransforms: <TModel>(entityOrType: TNew<TModel> | TModel) => IEntityTransformer[] | null | undefined;
declare const entityMaxAge: <TModel>(entityOrType: TNew<TModel> | TModel | TModel[]) => number;

declare function checkKeyName(type: any, modelName: string): boolean;
declare function getKeyNames(action: IEntityAction): string[];
declare function getKeyNamesFromModel<TModel>(type: new () => TModel): string[];
declare function getKeyNamesFromEntity<TModel>(entity: TModel): string[];
declare function getKey(action: IEntityAction, entity: any): EntityIdentity;
declare function getKeyFromModel<TModel>(type: new () => TModel, entity: TModel): EntityIdentity;
declare function getKeyFromEntity<TModel>(entity: TModel): EntityIdentity;

declare const autoEntityReducer: (reducer: ActionReducer<any>, state: any, action: EntityActions<any>) => any;

declare function stateNameFromAction(action: IEntityAction): string;

interface IEntityRef<TModel> {
    info: IEntityInfo;
    entity: TModel;
}
interface IEntityIdentityRef {
    info: IEntityInfo;
    entityIdentity: EntityIdentity;
}
interface IEntityIdentitiesRef {
    info: IEntityInfo;
    entityIdentities: EntityIdentity[];
}
interface IEntityPageRef<TModel> extends IEntityRef<TModel[]> {
    pageInfo: IPageInfo;
}
interface IEntityRangeRef<TModel> extends IEntityRef<TModel[]> {
    rangeInfo: IRangeInfo;
}

/**
 * Looks up client-provided entity service class using Angular's injector and this package's naming
 * conventions.  Then calls client's service and provides success/failure handling.
 */
declare class NgrxAutoEntityService {
    private readonly injector;
    load<TModel>(entityInfo: IEntityInfo, keys: any, criteria?: any): Observable<IEntityRef<TModel>>;
    loadAll<TModel>(entityInfo: IEntityInfo, criteria?: any): Observable<IEntityRef<TModel[]>>;
    loadMany<TModel>(entityInfo: IEntityInfo, criteria?: any): Observable<IEntityRef<TModel[]>>;
    loadPage<TModel>(entityInfo: IEntityInfo, page: Page, criteria?: any): Observable<IEntityPageRef<TModel>>;
    loadRange<TModel>(entityInfo: IEntityInfo, range: Range, criteria?: any): Observable<IEntityRangeRef<TModel>>;
    create<TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any): Observable<IEntityRef<TModel>>;
    createMany<TModel>(entityInfo: IEntityInfo, entities: TModel[], criteria?: any): Observable<IEntityRef<TModel[]>>;
    update<TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any): Observable<IEntityRef<TModel>>;
    updateMany<TModel>(entityInfo: IEntityInfo, entities: TModel[], criteria?: any): Observable<IEntityRef<TModel[]>>;
    upsert<TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any): Observable<IEntityRef<TModel>>;
    upsertMany<TModel>(entityInfo: IEntityInfo, entities: TModel[], criteria?: any): Observable<IEntityRef<TModel[]>>;
    replace<TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any): Observable<IEntityRef<TModel>>;
    replaceMany<TModel>(entityInfo: IEntityInfo, entities: TModel[], criteria?: any): Observable<IEntityRef<TModel[]>>;
    delete<TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any): Observable<IEntityRef<TModel>>;
    deleteMany<TModel>(entityInfo: IEntityInfo, entities: TModel[], criteria?: any): Observable<IEntityRef<TModel[]>>;
    deleteByKey<TModel>(entityInfo: IEntityInfo, key: EntityIdentity, criteria?: any): Observable<IEntityIdentityRef>;
    deleteManyByKey<TModel>(entityInfo: IEntityInfo, keys: EntityIdentity[], criteria?: any): Observable<IEntityIdentitiesRef>;
    static ɵfac: i0.ɵɵFactoryDeclaration<NgrxAutoEntityService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<NgrxAutoEntityService>;
}

interface IEntityError {
    info: IEntityInfo;
    message?: string;
    err?: any;
}
interface IEntityWithPageInfo<TModel> {
    entities: TModel[];
    pageInfo: IPageInfo;
}
interface IEntityWithRangeInfo<TModel> {
    entities: TModel[];
    rangeInfo: IRangeInfo;
}

interface IAutoEntityService<TModel> {
    load?(entityInfo: IEntityInfo, keys: any, criteria?: any): Observable<TModel>;
    loadMany?(entityInfo: IEntityInfo, criteria?: any): Observable<TModel[]>;
    loadAll?(entityInfo: IEntityInfo, criteria?: any): Observable<TModel[]>;
    loadPage?(entityInfo: IEntityInfo, page: Page, criteria?: any): Observable<IEntityWithPageInfo<TModel>>;
    loadRange?(entityInfo: IEntityInfo, range: Range, criteria?: any): Observable<IEntityWithRangeInfo<TModel>>;
    create?(entityInfo: IEntityInfo, entity: TModel | any, criteria?: any, originalEntity?: TModel): Observable<TModel>;
    createMany?(entityInfo: IEntityInfo, entities: Array<TModel | any>, criteria?: any, originalEntities?: TModel[]): Observable<TModel[]>;
    update?(entityInfo: IEntityInfo, entity: TModel | any, criteria?: any, originalEntity?: TModel): Observable<TModel>;
    updateMany?(entityInfo: IEntityInfo, entities: Array<TModel | any>, criteria?: any, originalEntities?: TModel[]): Observable<TModel[]>;
    upsert?(entityInfo: IEntityInfo, entity: TModel | any, criteria?: any, originalEntity?: TModel): Observable<TModel>;
    upsertMany?(entityInfo: IEntityInfo, entities: Array<TModel | any>, criteria?: any, originalEntities?: TModel[]): Observable<TModel[]>;
    replace?(entityInfo: IEntityInfo, entity: TModel | any, criteria?: any, originalEntity?: TModel): Observable<TModel>;
    replaceMany?(entityInfo: IEntityInfo, entities: Array<TModel | any>, criteria?: any, originalEntities?: TModel[]): Observable<TModel[]>;
    delete?(entityInfo: IEntityInfo, entity: TModel | any, criteria?: any, originalEntity?: TModel): Observable<TModel>;
    deleteMany?(entityInfo: IEntityInfo, entities: Array<TModel | any>, criteria?: any, originalEntities?: TModel[]): Observable<TModel[]>;
    deleteByKey?(entityInfo: IEntityInfo, key: EntityIdentity, criteria?: any): Observable<EntityIdentity>;
    deleteManyByKeys?(entityInfo: IEntityInfo, keys: EntityIdentity[], criteria?: any): Observable<EntityIdentity[]>;
}

declare const transformEntityFromServer: <TModel>(entityInfo: IEntityInfo, entity: any, criteria?: any) => TModel;
declare const transformEntitiesFromServer: <TModel>(entityInfo: IEntityInfo, entities: any[], criteria?: any) => TModel[];
declare const transformEntityToServer: <TModel>(entityInfo: IEntityInfo, entity: TModel, criteria?: any) => any;
declare const transformEntitiesToServer: <TModel>(entityInfo: IEntityInfo, entities: any[], criteria?: any) => TModel[];

/**
 * Rxjs operators that are intended to be called by client-defined Effects class
 */
declare class EntityOperators {
    private readonly entityService;
    load<TModel>(): (source: Observable<Load<TModel>>) => Observable<LoadSuccess<TModel> | LoadFailure<TModel>>;
    loadMany<TModel>(): (source: Observable<LoadMany<TModel>>) => Observable<LoadManySuccess<TModel> | LoadManyFailure<TModel>>;
    loadAll<TModel>(): (source: Observable<LoadAll<TModel>>) => Observable<LoadAllSuccess<TModel> | LoadAllFailure<TModel>>;
    loadPage<TModel>(): (source: Observable<LoadPage<TModel>>) => Observable<LoadPageSuccess<TModel> | LoadPageFailure<TModel>>;
    loadRange<TModel>(): (source: Observable<LoadRange<TModel>>) => Observable<LoadRangeSuccess<TModel> | LoadRangeFailure<TModel>>;
    create<TModel>(): (source: Observable<Create<TModel>>) => Observable<CreateSuccess<TModel> | CreateFailure<TModel>>;
    createMany<TModel>(): (source: Observable<CreateMany<TModel>>) => Observable<CreateManySuccess<TModel> | CreateManyFailure<TModel>>;
    update<TModel>(): (source: Observable<Update<TModel>>) => Observable<UpdateSuccess<TModel> | UpdateFailure<TModel>>;
    updateMany<TModel>(): (source: Observable<UpdateMany<TModel>>) => Observable<UpdateManySuccess<TModel> | UpdateManyFailure<TModel>>;
    upsert<TModel>(): (source: Observable<Upsert<TModel>>) => Observable<UpsertSuccess<TModel> | UpsertFailure<TModel>>;
    upsertMany<TModel>(): (source: Observable<UpsertMany<TModel>>) => Observable<UpsertManySuccess<TModel> | UpsertManyFailure<TModel>>;
    replace<TModel>(): (source: Observable<Replace<TModel>>) => Observable<ReplaceSuccess<TModel> | ReplaceFailure<TModel>>;
    replaceMany<TModel>(): (source: Observable<ReplaceMany<TModel>>) => Observable<ReplaceManySuccess<TModel> | ReplaceManyFailure<TModel>>;
    delete<TModel>(): (source: Observable<Delete<TModel>>) => Observable<DeleteSuccess<TModel> | DeleteFailure<TModel>>;
    deleteMany<TModel>(): (source: Observable<DeleteMany<TModel>>) => Observable<DeleteManySuccess<TModel> | DeleteManyFailure<TModel>>;
    deleteByKey<TModel>(): (source: Observable<DeleteByKey<TModel>>) => Observable<DeleteByKeySuccess<TModel> | DeleteByKeyFailure<TModel>>;
    deleteManyByKey<TModel>(): (source: Observable<DeleteManyByKeys<TModel>>) => Observable<DeleteManyByKeysSuccess<TModel> | DeleteManyByKeysFailure<TModel>>;
    select<TModel>(): (source: Observable<Select<TModel>>) => Observable<Selected<TModel>>;
    selectByKey<TModel>(): (source: Observable<SelectByKey<TModel>>) => Observable<Selected<TModel>>;
    selectMany<TModel>(): (source: Observable<SelectMany<TModel>>) => Observable<SelectedMany<TModel>>;
    selectMore<TModel>(): (source: Observable<SelectMore<TModel>>) => Observable<SelectedMore<TModel>>;
    selectManyByKeys<TModel>(): (source: Observable<SelectManyByKeys<TModel>>) => Observable<SelectedMany<TModel>>;
    selectMoreByKeys<TModel>(): (source: Observable<SelectMoreByKeys<TModel>>) => Observable<SelectedMore<TModel>>;
    deselect<TModel>(): (source: Observable<Deselect<TModel>>) => Observable<Deselected<TModel>>;
    deselectMany<TModel>(): (source: Observable<DeselectMany<TModel>>) => Observable<DeselectedMany<TModel>>;
    deselectManyByKeys<TModel>(): (source: Observable<DeselectManyByKeys<TModel>>) => Observable<DeselectedMany<TModel>>;
    deselectAll<TModel>(): (source: Observable<DeselectAll<TModel>>) => Observable<DeselectedMany<TModel>>;
    editNew<TModel>(): (source: Observable<EditNew<TModel>>) => Observable<Edited<TModel>>;
    edit<TModel>(): (source: Observable<Edit<TModel>>) => Observable<Edited<TModel>>;
    editByKey<TModel>(): (source: Observable<EditByKey<TModel>>) => Observable<EditedByKey<TModel>>;
    change<TModel>(): (source: Observable<Change<TModel>>) => Observable<Changed<TModel>>;
    endEdit<TModel>(): (source: Observable<EndEdit<TModel>>) => Observable<EditEnded<TModel>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<EntityOperators, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<EntityOperators>;
}

/**
 * Fully-featured entity effects class that provides all standard
 * effect handling for all CURDL operations.
 */
declare class EntityEffects {
    private readonly actions$;
    private readonly ops;
    private readonly ifnOps;
    load$: Observable<_briebug_ngrx_auto_entity.LoadSuccess<unknown> | _briebug_ngrx_auto_entity.LoadFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadIfNecessary$: Observable<_briebug_ngrx_auto_entity.Load<any>> & _ngrx_effects.CreateEffectMetadata;
    loadAll$: Observable<_briebug_ngrx_auto_entity.LoadAllSuccess<unknown> | _briebug_ngrx_auto_entity.LoadAllFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadAllIfNecessary$: Observable<_briebug_ngrx_auto_entity.LoadAll<any>> & _ngrx_effects.CreateEffectMetadata;
    loadMany$: Observable<_briebug_ngrx_auto_entity.LoadManySuccess<unknown> | _briebug_ngrx_auto_entity.LoadManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadManyIfNecessary$: Observable<_briebug_ngrx_auto_entity.LoadMany<any>> & _ngrx_effects.CreateEffectMetadata;
    loadPage$: Observable<_briebug_ngrx_auto_entity.LoadPageSuccess<unknown> | _briebug_ngrx_auto_entity.LoadPageFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadPageIfNecessary$: Observable<_briebug_ngrx_auto_entity.LoadPage<any>> & _ngrx_effects.CreateEffectMetadata;
    loadRange$: Observable<_briebug_ngrx_auto_entity.LoadRangeSuccess<unknown> | _briebug_ngrx_auto_entity.LoadRangeFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadRangeIfNecessary$: Observable<_briebug_ngrx_auto_entity.LoadRange<any>> & _ngrx_effects.CreateEffectMetadata;
    create$: Observable<Action>;
    createMany$: Observable<Action>;
    update$: Observable<_briebug_ngrx_auto_entity.UpdateSuccess<unknown> | _briebug_ngrx_auto_entity.UpdateFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    updateMany$: Observable<_briebug_ngrx_auto_entity.UpdateManySuccess<unknown> | _briebug_ngrx_auto_entity.UpdateManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    upsert$: Observable<_briebug_ngrx_auto_entity.UpsertSuccess<unknown> | _briebug_ngrx_auto_entity.UpsertFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    upsertMany$: Observable<_briebug_ngrx_auto_entity.UpsertManySuccess<unknown> | _briebug_ngrx_auto_entity.UpsertManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    replace$: Observable<_briebug_ngrx_auto_entity.ReplaceSuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    replaceMany$: Observable<_briebug_ngrx_auto_entity.ReplaceManySuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    delete$: Observable<_briebug_ngrx_auto_entity.DeleteSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteMany$: Observable<_briebug_ngrx_auto_entity.DeleteManySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteByKey$: Observable<_briebug_ngrx_auto_entity.DeleteByKeySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteByKeyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteManyByKeys$: Observable<_briebug_ngrx_auto_entity.DeleteManyByKeysSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyByKeysFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<EntityEffects, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<EntityEffects>;
}

declare class LoadEffects {
    private readonly actions$;
    private readonly ops;
    load$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadSuccess<unknown> | _briebug_ngrx_auto_entity.LoadFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadAll$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadAllSuccess<unknown> | _briebug_ngrx_auto_entity.LoadAllFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadMany$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadManySuccess<unknown> | _briebug_ngrx_auto_entity.LoadManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadPage$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadPageSuccess<unknown> | _briebug_ngrx_auto_entity.LoadPageFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    loadRange$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadRangeSuccess<unknown> | _briebug_ngrx_auto_entity.LoadRangeFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadEffects, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadEffects>;
}

declare class LoadIfNecessaryEffects {
    private readonly actions$;
    private readonly ifnOps;
    loadIfNecessary$: rxjs.Observable<_briebug_ngrx_auto_entity.Load<any>> & _ngrx_effects.CreateEffectMetadata;
    loadAllIfNecessary$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadAll<any>> & _ngrx_effects.CreateEffectMetadata;
    loadManyIfNecessary$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadMany<any>> & _ngrx_effects.CreateEffectMetadata;
    loadPageIfNecessary$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadPage<any>> & _ngrx_effects.CreateEffectMetadata;
    loadRangeIfNecessary$: rxjs.Observable<_briebug_ngrx_auto_entity.LoadRange<any>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadIfNecessaryEffects, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadIfNecessaryEffects>;
}

declare class CUDEffects {
    private readonly actions$;
    private readonly ops;
    create$: Observable<Action>;
    createMany$: Observable<Action>;
    update$: Observable<_briebug_ngrx_auto_entity.UpdateSuccess<unknown> | _briebug_ngrx_auto_entity.UpdateFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    updateMany$: Observable<_briebug_ngrx_auto_entity.UpdateManySuccess<unknown> | _briebug_ngrx_auto_entity.UpdateManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    upsert$: Observable<_briebug_ngrx_auto_entity.UpsertSuccess<unknown> | _briebug_ngrx_auto_entity.UpsertFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    upsertMany$: Observable<_briebug_ngrx_auto_entity.UpsertManySuccess<unknown> | _briebug_ngrx_auto_entity.UpsertManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    replace$: Observable<_briebug_ngrx_auto_entity.ReplaceSuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    replaceMany$: Observable<_briebug_ngrx_auto_entity.ReplaceManySuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    delete$: Observable<_briebug_ngrx_auto_entity.DeleteSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteMany$: Observable<_briebug_ngrx_auto_entity.DeleteManySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteByKey$: Observable<_briebug_ngrx_auto_entity.DeleteByKeySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteByKeyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deleteManyByKeys$: Observable<_briebug_ngrx_auto_entity.DeleteManyByKeysSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyByKeysFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<CUDEffects, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CUDEffects>;
}

declare class ExtraEffects {
    private readonly actions$;
    private readonly ops;
    select$: rxjs.Observable<_briebug_ngrx_auto_entity.Selected<unknown>> & _ngrx_effects.CreateEffectMetadata;
    selectByKey$: rxjs.Observable<_briebug_ngrx_auto_entity.Selected<unknown>> & _ngrx_effects.CreateEffectMetadata;
    selectMany$: rxjs.Observable<_briebug_ngrx_auto_entity.SelectedMany<unknown>> & _ngrx_effects.CreateEffectMetadata;
    selectMore$: rxjs.Observable<SelectedMore<unknown>> & _ngrx_effects.CreateEffectMetadata;
    selectManyByKeys$: rxjs.Observable<_briebug_ngrx_auto_entity.SelectedMany<unknown>> & _ngrx_effects.CreateEffectMetadata;
    selectMoreByKeys$: rxjs.Observable<SelectedMore<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deselect$: rxjs.Observable<_briebug_ngrx_auto_entity.Deselected<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deselectMany$: rxjs.Observable<DeselectedMany<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deselectManyByKeys$: rxjs.Observable<DeselectedMany<unknown>> & _ngrx_effects.CreateEffectMetadata;
    deselectAll$: rxjs.Observable<DeselectedMany<unknown>> & _ngrx_effects.CreateEffectMetadata;
    editNew$: rxjs.Observable<_briebug_ngrx_auto_entity.Edited<unknown>> & _ngrx_effects.CreateEffectMetadata;
    edit$: rxjs.Observable<_briebug_ngrx_auto_entity.Edited<unknown>> & _ngrx_effects.CreateEffectMetadata;
    editByKey$: rxjs.Observable<_briebug_ngrx_auto_entity.EditedByKey<unknown>> & _ngrx_effects.CreateEffectMetadata;
    change$: rxjs.Observable<_briebug_ngrx_auto_entity.Changed<unknown>> & _ngrx_effects.CreateEffectMetadata;
    endEdit$: rxjs.Observable<_briebug_ngrx_auto_entity.EditEnded<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<ExtraEffects, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ExtraEffects>;
}

declare class LoadEffect {
    private readonly actions$;
    private readonly ops;
    load$: Observable<Action>;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadEffect>;
}
declare class LoadAllEffect {
    private readonly actions$;
    private readonly ops;
    loadAll$: Observable<_briebug_ngrx_auto_entity.LoadAllSuccess<unknown> | _briebug_ngrx_auto_entity.LoadAllFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadAllEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadAllEffect>;
}
declare class LoadManyEffect {
    private readonly actions$;
    private readonly ops;
    loadMany$: Observable<_briebug_ngrx_auto_entity.LoadManySuccess<unknown> | _briebug_ngrx_auto_entity.LoadManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadManyEffect>;
}
declare class LoadPageEffect {
    private readonly actions$;
    private readonly ops;
    loadPage$: Observable<_briebug_ngrx_auto_entity.LoadPageSuccess<unknown> | _briebug_ngrx_auto_entity.LoadPageFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadPageEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadPageEffect>;
}
declare class LoadRangeEffect {
    private readonly actions$;
    private readonly ops;
    loadRange$: Observable<_briebug_ngrx_auto_entity.LoadRangeSuccess<unknown> | _briebug_ngrx_auto_entity.LoadRangeFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadRangeEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LoadRangeEffect>;
}

declare class CreateEffect {
    private readonly actions$;
    private readonly ops;
    create$: Observable<Action>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CreateEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CreateEffect>;
}
declare class CreateManyEffect {
    private readonly actions$;
    private readonly ops;
    createMany$: Observable<Action>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CreateManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CreateManyEffect>;
}
declare class UpdateEffect {
    private readonly actions$;
    private readonly ops;
    update$: Observable<_briebug_ngrx_auto_entity.UpdateSuccess<unknown> | _briebug_ngrx_auto_entity.UpdateFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<UpdateEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<UpdateEffect>;
}
declare class UpdateManyEffect {
    private readonly actions$;
    private readonly ops;
    updateMany$: Observable<_briebug_ngrx_auto_entity.UpdateManySuccess<unknown> | _briebug_ngrx_auto_entity.UpdateManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<UpdateManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<UpdateManyEffect>;
}
declare class UpsertEffect {
    private readonly actions$;
    private readonly ops;
    update$: Observable<_briebug_ngrx_auto_entity.UpsertSuccess<unknown> | _briebug_ngrx_auto_entity.UpsertFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<UpsertEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<UpsertEffect>;
}
declare class UpsertManyEffect {
    private readonly actions$;
    private readonly ops;
    updateMany$: Observable<_briebug_ngrx_auto_entity.UpsertManySuccess<unknown> | _briebug_ngrx_auto_entity.UpsertManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<UpsertManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<UpsertManyEffect>;
}
declare class ReplaceEffect {
    private readonly actions$;
    private readonly ops;
    replace$: Observable<_briebug_ngrx_auto_entity.ReplaceSuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<ReplaceEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ReplaceEffect>;
}
declare class ReplaceManyEffect {
    private readonly actions$;
    private readonly ops;
    replaceMany$: Observable<_briebug_ngrx_auto_entity.ReplaceManySuccess<unknown> | _briebug_ngrx_auto_entity.ReplaceManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<ReplaceManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ReplaceManyEffect>;
}
declare class DeleteEffect {
    private readonly actions$;
    private readonly ops;
    delete$: Observable<_briebug_ngrx_auto_entity.DeleteSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeleteEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<DeleteEffect>;
}
declare class DeleteManyEffect {
    private readonly actions$;
    private readonly ops;
    deleteMany$: Observable<_briebug_ngrx_auto_entity.DeleteManySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeleteManyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<DeleteManyEffect>;
}
declare class DeleteByKeyEffect {
    private readonly actions$;
    private readonly ops;
    deleteByKey$: Observable<_briebug_ngrx_auto_entity.DeleteByKeySuccess<unknown> | _briebug_ngrx_auto_entity.DeleteByKeyFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeleteByKeyEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<DeleteByKeyEffect>;
}
declare class DeleteManyByKeysEffect {
    private readonly actions$;
    private readonly ops;
    deleteManyByKeys$: Observable<_briebug_ngrx_auto_entity.DeleteManyByKeysSuccess<unknown> | _briebug_ngrx_auto_entity.DeleteManyByKeysFailure<unknown>> & _ngrx_effects.CreateEffectMetadata;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeleteManyByKeysEffect, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<DeleteManyByKeysEffect>;
}

declare const NGRX_AUTO_ENTITY_APP_STORE: InjectionToken<Store<object>>;

/** @internal */
declare const NAE_UNDEFINED: InjectionToken<any>;

export { CUDEffects, Change, Changed, Clear, Create, CreateEffect, CreateFailure, CreateMany, CreateManyEffect, CreateManyFailure, CreateManySuccess, CreateSuccess, Delete, DeleteByKey, DeleteByKeyEffect, DeleteByKeyFailure, DeleteByKeySuccess, DeleteEffect, DeleteFailure, DeleteMany, DeleteManyByKeys, DeleteManyByKeysEffect, DeleteManyByKeysFailure, DeleteManyByKeysSuccess, DeleteManyEffect, DeleteManyFailure, DeleteManySuccess, DeleteSuccess, Deselect, DeselectAll, DeselectMany, DeselectManyByKeys, Deselected, ENTITY_OPTS_PROP, Edit, EditByKey, EditEnded, EditNew, Edited, EditedByKey, EndEdit, Entity, EntityAction, EntityActionTypes, EntityAge, EntityEffects, EntityOperators, ExtraEffects, Key, Load, LoadAll, LoadAllEffect, LoadAllFailure, LoadAllIfNecessary, LoadAllSuccess, LoadEffect, LoadEffects, LoadFailure, LoadIfNecessary, LoadIfNecessaryEffects, LoadMany, LoadManyEffect, LoadManyFailure, LoadManyIfNecessary, LoadManySuccess, LoadPage, LoadPageEffect, LoadPageFailure, LoadPageIfNecessary, LoadPageSuccess, LoadRange, LoadRangeEffect, LoadRangeFailure, LoadRangeIfNecessary, LoadRangeSuccess, LoadSuccess, NAE_TYPE_ACTION_CACHE, NGRX_AUTO_ENTITY_APP_STORE, NgRxAutoEntityFeatureModule, NgRxAutoEntityRootModuleNoEffects, NgRxAutoEntityRootModuleNoEntityEffects, NgRxAutoEntityRootModuleWithEffects, NgrxAutoEntityModule, NgrxAutoEntityService, Replace, ReplaceEffect, ReplaceFailure, ReplaceMany, ReplaceManyEffect, ReplaceManyFailure, ReplaceManySuccess, ReplaceSuccess, Select, SelectByKey, SelectMany, SelectManyByKeys, SelectMore, SelectMoreByKeys, Selected, SelectedMany, Update, UpdateEffect, UpdateFailure, UpdateMany, UpdateManyEffect, UpdateManyFailure, UpdateManySuccess, UpdateSuccess, Upsert, UpsertEffect, UpsertFailure, UpsertMany, UpsertManyEffect, UpsertManyFailure, UpsertManySuccess, UpsertSuccess, all, autoEntityMetaReducer, autoEntityReducer, buildActionMap, buildFacade, buildFeatureState, buildSelectorMap, buildState, checkKeyName, curd, entityComparer, entityMaxAge, entityTransforms, except, extra, fromEntityActions, getKey, getKeyFromEntity, getKeyFromModel, getKeyNames, getKeyNamesFromEntity, getKeyNamesFromModel, getNgRxAutoEntityMetaReducer, isEntityActionInstance, loads, makeEntity, matching, nameOfEntity, ofEntityAction, ofEntityType, pluralNameOfEntity, provideAutoEntityState, provideAutoEntityStore, provideEntityService, stateNameFromAction, stateNameOfEntity, transformEntitiesFromServer, transformEntitiesToServer, transformEntityFromServer, transformEntityToServer, uriNameOfEntity, withCustomStore, withoutEntityEffects, withoutExtraEffects, NAE_UNDEFINED as ɵNAE_UNDEFINED };
export type { CustomStoreFeature, EntityActions, EntityEffectsFeature, EntityIdentity, ExtraEffectsFeature, IAutoEntityService, ICorrelatedAction, IEffectExcept, IEffectExclusions, IEntityDictionary, IEntityError, IEntityFacade, IEntityIdentitiesRef, IEntityIdentityRef, IEntityInfo, IEntityOptions, IEntityPageRef, IEntityRangeRef, IEntityRef, IEntityState, IEntityTransformer, IEntityWithPageInfo, IEntityWithRangeInfo, IFirstLastRange, IModelClass, IModelState, IPage, IPageInfo, IRangeInfo, ISelectorMap, ISkipTakeRange, IStartEndRange, NgRxAutoEntityFeatures, NgRxAutoEntityModuleConfig, Page, Range, RangeValue };
