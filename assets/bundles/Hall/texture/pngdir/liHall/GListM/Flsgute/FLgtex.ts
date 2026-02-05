/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFunHall } from "../../../../script/External/ExternalFunHall";

import { Component, Sprite, _decorator } from "cc";
import { ExternalFun } from "../../../../../../../Script/External/ExternalFun";

const { ccclass, property } = _decorator;

@ccclass("FLgtex")
export default class FLgtex extends Component {

 
    private speed: number = 1.5;

    private _time: number = 0;

    private useShader: boolean = false;

    private intervalTime: number = 0;

    start() {
        this.intervalTime = ExternalFun.randomNumber(5,9);
    }

    setFluxayShader(useShader: boolean, fristTime?:number, intervalTime?:number): void {
        if(!useShader)return;
        this.scheduleOnce(() => { this.useShader = useShader},fristTime);
        this.intervalTime = intervalTime;
    }

    // protected update(dt) {

    //     if(!this.useShader) {
    //         return;
    //     }

    //     if (this._time > this.intervalTime) {
    //         this._time = 0;
    //     }

    //     let _materi2 = this.node.getComponent(Sprite).getSharedMaterial(0);
    //     _materi2.setProperty("u_time", this._time);
    //     this._time += dt * this.speed;

    // }
    
}
