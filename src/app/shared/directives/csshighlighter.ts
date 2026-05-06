import { Directive, ElementRef, OnInit } from "@angular/core";

@Directive({
    selector: '[basicCss]'
})
export class CssHighLighterDirective implements OnInit {

constructor(private _eleRef: ElementRef){

}
        ngOnInit(): void {
            console.log(this._eleRef.nativeElement)
           this._eleRef.nativeElement.style.backgroundColor='yellow'
            this._eleRef.nativeElement.style.Color='white'
            this._eleRef.nativeElement.style.padding='10px'
            this._eleRef.nativeElement.style.borderRadius='5px'

        }

    }