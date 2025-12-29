import { NgModule } from '@angular/core';
import { _provideAutoEntityState, _provideAutoEntityStore, _withoutCustomStore, withoutEntityEffects, withoutExtraEffects } from './provider';
import * as i0 from "@angular/core";
export class NgRxAutoEntityRootModuleWithEffects {
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleWithEffects, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleWithEffects }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleWithEffects }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleWithEffects, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
export class NgRxAutoEntityRootModuleNoEntityEffects {
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEntityEffects, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEntityEffects }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEntityEffects }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEntityEffects, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
export class NgRxAutoEntityRootModuleNoEffects {
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEffects, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEffects }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEffects }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityRootModuleNoEffects, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
export class NgRxAutoEntityFeatureModule {
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityFeatureModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityFeatureModule }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityFeatureModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgRxAutoEntityFeatureModule, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
export class NgrxAutoEntityModule {
    /** @deprecated use {@link provideAutoEntityStore} */
    static forRoot() {
        return {
            ngModule: NgRxAutoEntityRootModuleWithEffects,
            providers: _provideAutoEntityStore([_withoutCustomStore()])
        };
    }
    /** @deprecated use {@link provideAutoEntityStore} passing in {@link withoutEntityEffects} */
    static forRootNoEntityEffects() {
        return {
            ngModule: NgRxAutoEntityRootModuleNoEntityEffects,
            providers: _provideAutoEntityStore([withoutEntityEffects(), _withoutCustomStore()])
        };
    }
    /** @deprecated use {@link provideAutoEntityStore} passing in {@link withoutEntityEffects} and {@link withoutExtraEffects} */
    static forRootNoEffects() {
        return {
            ngModule: NgRxAutoEntityRootModuleNoEffects,
            providers: _provideAutoEntityStore([withoutEntityEffects(), withoutExtraEffects(), _withoutCustomStore()])
        };
    }
    /** @deprecated use {@link provideAutoEntityState} */
    static forFeature() {
        return {
            ngModule: NgRxAutoEntityFeatureModule,
            providers: _provideAutoEntityState()
        };
    }
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityModule }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityModule, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW9kdWxlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbmdyeC1hdXRvLWVudGl0eS9zcmMvbGliL21vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQXVCLFFBQVEsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUU5RCxPQUFPLEVBQ0wsdUJBQXVCLEVBQ3ZCLHVCQUF1QixFQUN2QixtQkFBbUIsRUFDbkIsb0JBQW9CLEVBQ3BCLG1CQUFtQixFQUNwQixNQUFNLFlBQVksQ0FBQzs7QUFRcEIsTUFBTSxPQUFPLG1DQUFtQztpSUFBbkMsbUNBQW1DO2tJQUFuQyxtQ0FBbUM7a0lBQW5DLG1DQUFtQzs7MkZBQW5DLG1DQUFtQztrQkFEL0MsUUFBUTttQkFBQyxFQUFFOztBQUlaLE1BQU0sT0FBTyx1Q0FBdUM7aUlBQXZDLHVDQUF1QztrSUFBdkMsdUNBQXVDO2tJQUF2Qyx1Q0FBdUM7OzJGQUF2Qyx1Q0FBdUM7a0JBRG5ELFFBQVE7bUJBQUMsRUFBRTs7QUFJWixNQUFNLE9BQU8saUNBQWlDO2lJQUFqQyxpQ0FBaUM7a0lBQWpDLGlDQUFpQztrSUFBakMsaUNBQWlDOzsyRkFBakMsaUNBQWlDO2tCQUQ3QyxRQUFRO21CQUFDLEVBQUU7O0FBSVosTUFBTSxPQUFPLDJCQUEyQjtpSUFBM0IsMkJBQTJCO2tJQUEzQiwyQkFBMkI7a0lBQTNCLDJCQUEyQjs7MkZBQTNCLDJCQUEyQjtrQkFEdkMsUUFBUTttQkFBQyxFQUFFOztBQUlaLE1BQU0sT0FBTyxvQkFBb0I7SUFDL0IscURBQXFEO0lBQ3JELE1BQU0sQ0FBQyxPQUFPO1FBQ1osT0FBTztZQUNMLFFBQVEsRUFBRSxtQ0FBbUM7WUFDN0MsU0FBUyxFQUFFLHVCQUF1QixDQUFDLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1NBQzVELENBQUM7SUFDSixDQUFDO0lBRUQsNkZBQTZGO0lBQzdGLE1BQU0sQ0FBQyxzQkFBc0I7UUFDM0IsT0FBTztZQUNMLFFBQVEsRUFBRSx1Q0FBdUM7WUFDakQsU0FBUyxFQUFFLHVCQUF1QixDQUFDLENBQUMsb0JBQW9CLEVBQUUsRUFBRSxtQkFBbUIsRUFBRSxDQUFDLENBQUM7U0FDcEYsQ0FBQztJQUNKLENBQUM7SUFFRCw2SEFBNkg7SUFDN0gsTUFBTSxDQUFDLGdCQUFnQjtRQUNyQixPQUFPO1lBQ0wsUUFBUSxFQUFFLGlDQUFpQztZQUMzQyxTQUFTLEVBQUUsdUJBQXVCLENBQUMsQ0FBQyxvQkFBb0IsRUFBRSxFQUFFLG1CQUFtQixFQUFFLEVBQUUsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1NBQzNHLENBQUM7SUFDSixDQUFDO0lBRUQscURBQXFEO0lBQ3JELE1BQU0sQ0FBQyxVQUFVO1FBQ2YsT0FBTztZQUNMLFFBQVEsRUFBRSwyQkFBMkI7WUFDckMsU0FBUyxFQUFFLHVCQUF1QixFQUFFO1NBQ3JDLENBQUM7SUFDSixDQUFDO2lJQS9CVSxvQkFBb0I7a0lBQXBCLG9CQUFvQjtrSUFBcEIsb0JBQW9COzsyRkFBcEIsb0JBQW9CO2tCQURoQyxRQUFRO21CQUFDLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBNb2R1bGVXaXRoUHJvdmlkZXJzLCBOZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG5pbXBvcnQge1xuICBfcHJvdmlkZUF1dG9FbnRpdHlTdGF0ZSxcbiAgX3Byb3ZpZGVBdXRvRW50aXR5U3RvcmUsXG4gIF93aXRob3V0Q3VzdG9tU3RvcmUsXG4gIHdpdGhvdXRFbnRpdHlFZmZlY3RzLFxuICB3aXRob3V0RXh0cmFFZmZlY3RzXG59IGZyb20gJy4vcHJvdmlkZXInO1xuXG4gXG5leHBvcnQgaW50ZXJmYWNlIE5nUnhBdXRvRW50aXR5TW9kdWxlQ29uZmlnIHtcbiAgZXhjbHVkZUVmZmVjdHM/OiBib29sZWFuO1xufVxuXG5ATmdNb2R1bGUoe30pXG5leHBvcnQgY2xhc3MgTmdSeEF1dG9FbnRpdHlSb290TW9kdWxlV2l0aEVmZmVjdHMge31cblxuQE5nTW9kdWxlKHt9KVxuZXhwb3J0IGNsYXNzIE5nUnhBdXRvRW50aXR5Um9vdE1vZHVsZU5vRW50aXR5RWZmZWN0cyB7fVxuXG5ATmdNb2R1bGUoe30pXG5leHBvcnQgY2xhc3MgTmdSeEF1dG9FbnRpdHlSb290TW9kdWxlTm9FZmZlY3RzIHt9XG5cbkBOZ01vZHVsZSh7fSlcbmV4cG9ydCBjbGFzcyBOZ1J4QXV0b0VudGl0eUZlYXR1cmVNb2R1bGUge31cblxuQE5nTW9kdWxlKHt9KVxuZXhwb3J0IGNsYXNzIE5ncnhBdXRvRW50aXR5TW9kdWxlIHtcbiAgLyoqIEBkZXByZWNhdGVkIHVzZSB7QGxpbmsgcHJvdmlkZUF1dG9FbnRpdHlTdG9yZX0gKi9cbiAgc3RhdGljIGZvclJvb3QoKTogTW9kdWxlV2l0aFByb3ZpZGVyczxOZ1J4QXV0b0VudGl0eVJvb3RNb2R1bGVXaXRoRWZmZWN0cz4ge1xuICAgIHJldHVybiB7XG4gICAgICBuZ01vZHVsZTogTmdSeEF1dG9FbnRpdHlSb290TW9kdWxlV2l0aEVmZmVjdHMsXG4gICAgICBwcm92aWRlcnM6IF9wcm92aWRlQXV0b0VudGl0eVN0b3JlKFtfd2l0aG91dEN1c3RvbVN0b3JlKCldKVxuICAgIH07XG4gIH1cblxuICAvKiogQGRlcHJlY2F0ZWQgdXNlIHtAbGluayBwcm92aWRlQXV0b0VudGl0eVN0b3JlfSBwYXNzaW5nIGluIHtAbGluayB3aXRob3V0RW50aXR5RWZmZWN0c30gKi9cbiAgc3RhdGljIGZvclJvb3ROb0VudGl0eUVmZmVjdHMoKTogTW9kdWxlV2l0aFByb3ZpZGVyczxOZ1J4QXV0b0VudGl0eVJvb3RNb2R1bGVOb0VudGl0eUVmZmVjdHM+IHtcbiAgICByZXR1cm4ge1xuICAgICAgbmdNb2R1bGU6IE5nUnhBdXRvRW50aXR5Um9vdE1vZHVsZU5vRW50aXR5RWZmZWN0cyxcbiAgICAgIHByb3ZpZGVyczogX3Byb3ZpZGVBdXRvRW50aXR5U3RvcmUoW3dpdGhvdXRFbnRpdHlFZmZlY3RzKCksIF93aXRob3V0Q3VzdG9tU3RvcmUoKV0pXG4gICAgfTtcbiAgfVxuXG4gIC8qKiBAZGVwcmVjYXRlZCB1c2Uge0BsaW5rIHByb3ZpZGVBdXRvRW50aXR5U3RvcmV9IHBhc3NpbmcgaW4ge0BsaW5rIHdpdGhvdXRFbnRpdHlFZmZlY3RzfSBhbmQge0BsaW5rIHdpdGhvdXRFeHRyYUVmZmVjdHN9ICovXG4gIHN0YXRpYyBmb3JSb290Tm9FZmZlY3RzKCk6IE1vZHVsZVdpdGhQcm92aWRlcnM8TmdSeEF1dG9FbnRpdHlSb290TW9kdWxlTm9FZmZlY3RzPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG5nTW9kdWxlOiBOZ1J4QXV0b0VudGl0eVJvb3RNb2R1bGVOb0VmZmVjdHMsXG4gICAgICBwcm92aWRlcnM6IF9wcm92aWRlQXV0b0VudGl0eVN0b3JlKFt3aXRob3V0RW50aXR5RWZmZWN0cygpLCB3aXRob3V0RXh0cmFFZmZlY3RzKCksIF93aXRob3V0Q3VzdG9tU3RvcmUoKV0pXG4gICAgfTtcbiAgfVxuXG4gIC8qKiBAZGVwcmVjYXRlZCB1c2Uge0BsaW5rIHByb3ZpZGVBdXRvRW50aXR5U3RhdGV9ICovXG4gIHN0YXRpYyBmb3JGZWF0dXJlKCk6IE1vZHVsZVdpdGhQcm92aWRlcnM8TmdSeEF1dG9FbnRpdHlGZWF0dXJlTW9kdWxlPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG5nTW9kdWxlOiBOZ1J4QXV0b0VudGl0eUZlYXR1cmVNb2R1bGUsXG4gICAgICBwcm92aWRlcnM6IF9wcm92aWRlQXV0b0VudGl0eVN0YXRlKClcbiAgICB9O1xuICB9XG59XG4iXX0=