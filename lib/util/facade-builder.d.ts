import { IEntityFacadeBase } from './facade';
import { ISelectorMap } from './selector-map';
import { TNew } from '../actions/model-constructor';
/**
 * Builds a new facade class for the specified entity model and parent state.
 * @param selectors - the selector map for the specified entity
 * @param Type - the constructor for the specified entity
 */
export declare const buildFacade: <TModel, TParentState>(selectors: ISelectorMap<TParentState, TModel>, Type: TNew<TModel>) => IEntityFacadeBase<TModel>;
