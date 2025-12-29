import { EnvironmentProviders, InjectionToken, Provider, ProviderToken, Type } from '@angular/core';
import { Store } from '@ngrx/store';
import { autoEntityMetaReducer } from './reducer/meta-reducer';
/** @internal */
export declare function _assertProvider(token: ProviderToken<unknown>, message: string): void;
/** @internal */
export declare function _assertStoreProvided(): () => void;
/** @internal */
export declare function _assertEffectSourcesProvided(): () => void;
export interface NgRxAutoEntityFeature<FeatureKind extends NgRxAutoEntityFeatureKind> {
    ɵkind: FeatureKind;
    ɵproviders: Provider[];
}
/** @internal */
export declare function _isAutoEntityFeature<FeatureKind extends NgRxAutoEntityFeatureKind>(value: any): value is NgRxAutoEntityFeature<FeatureKind>;
/** @internal */
export declare function _includesFeature<FeatureKind extends NgRxAutoEntityFeatureKind>(features: NgRxAutoEntityFeatures[], featureKind: FeatureKind): boolean;
/** @internal */
export declare function _autoEntityFeature<FeatureKind extends NgRxAutoEntityFeatureKind>(kind: FeatureKind, providers: Provider[]): NgRxAutoEntityFeature<FeatureKind>;
export declare function getNgRxAutoEntityMetaReducer(): typeof autoEntityMetaReducer;
/** @internal */
export declare function _provideAutoEntityStore(features?: NgRxAutoEntityFeatures[]): Provider[];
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
export declare function provideAutoEntityStore(...features: NgRxAutoEntityFeatures[]): EnvironmentProviders;
/** @internal */
export declare function _resetInjectorDepth(): void;
export declare function addNgRxAutoEntityInjector(): void;
/** @internal */
export declare function _provideAutoEntityState(): Provider[];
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
export declare function provideAutoEntityState(): EnvironmentProviders;
/** @internal */
export declare function _resetProvidedServices(): void;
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
export declare function provideEntityService(modelType: Type<any>, service: Type<any>): EnvironmentProviders;
export type CustomStoreFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.CustomStoreFeature>;
/**
 * Customize the provided Auto-Entity Store.
 * @param storeProvider
 */
export declare function withCustomStore(storeProvider: Type<Store> | InjectionToken<Store>): CustomStoreFeature;
/**
 * Disables automatic providing of the Auto-Entity Store.
 * @internal
 */
export declare function _withoutCustomStore(): CustomStoreFeature;
export type EntityEffectsFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.EntityEffectsFeature>;
/** @internal */
export declare function _withEntityEffects(): EntityEffectsFeature;
/**
 * Prevent Auto-Entity from registering its entity effects.
 */
export declare function withoutEntityEffects(): EntityEffectsFeature;
export type ExtraEffectsFeature = NgRxAutoEntityFeature<NgRxAutoEntityFeatureKind.ExtraEffectsFeature>;
/** @internal */
export declare function _withExtraEffects(): ExtraEffectsFeature;
/**
 * Prevent Auto-Entity from registering its extra effects.
 *
 * This includes all select, deselect, and edit effects.
 */
export declare function withoutExtraEffects(): ExtraEffectsFeature;
export type NgRxAutoEntityFeatures = CustomStoreFeature | EntityEffectsFeature | ExtraEffectsFeature;
export declare const enum NgRxAutoEntityFeatureKind {
    CustomStoreFeature = 0,
    EntityEffectsFeature = 1,
    ExtraEffectsFeature = 2
}
