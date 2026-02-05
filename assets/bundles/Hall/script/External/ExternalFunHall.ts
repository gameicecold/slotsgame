
// /**
//  * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
//  */
// export class ExternalFunHall {

//     public static getScaleRate = function (designSize) {
//         //宽高比大于设计，针对全面屏，部分控件放大的比例
//         //var designS = cc.view.getDesignResolutionSize();
//         //var visibleS = cc.view.getVisibleSize();
//         var frameSize = cc.view.getFrameSize();
//         // var frameSize = cc.view.getFrameSize();
//         var frameProportion = frameSize.width / frameSize.height;
//         var designProportion = designSize.width / designSize.height;
//         frameProportion = parseFloat(frameProportion.toFixed(2));
//         designProportion = parseFloat(designProportion.toFixed(2));
//         // cc.log("frameProportion:" + frameProportion + " designProportion:" + designProportion);
//         if (frameProportion > designProportion) {
//             var scaleRate = frameProportion / designProportion;
//             return scaleRate;
//         } else {
//             return 1;
//         }
//     }
//     public static getExtraWidth() {
//         var canvasScript = cc.Canvas.instance;
//         var designSize = canvasScript.designResolution;
//         var dk = ExternalFunHall.getScaleRate(designSize);
//         var wid = canvasScript.designResolution.width * (dk - 1);
//         return wid;
//     }

//     public static designFit() {
//         var canvasScript = cc.Canvas.instance;
//         //var canvasScript = cc.find("Canvas").getComponent(cc.Canvas);
//         var designSize = canvasScript.designResolution;
//         var scale = ExternalFunHall.getScaleRate(designSize);
//         if (scale > 1) {
//             canvasScript.fitHeight = true;
//             canvasScript.fitWidth = false;
//         } else {
//             canvasScript.fitHeight = false;
//             canvasScript.fitWidth = true;
//         }
//     }

//     /**
//      * 返回一个范围内随机的整数
//      * @param min 最小值
//      * @param max 最大值
//      * @returns 
//      */
//     public static randomNumber(min: number, max: number): number {
//         return Math.floor(Math.random() * (max - min)) + min;
//     }

//     /**
//      * 返回一个范围内指定数量的整数Arry
//      * @param quantity 返回的数量
//      * @param min 最小值
//      * @param max 最大值
//      * @returns 
//      */
//     public static randomNumberArr(quantity: number, min: number, max: number): number[] {
//         let arr: number[] = [];
//         for (let i = 0; i < quantity; i++) {
//             arr[i] = Math.random() * (max - min + 1) + min;
//             for (let j = 0; j < i; j++) {
//                 if (arr[i] == arr[j]) {
//                     i = i - 1;
//                     break;
//                 }
//             }
//         }
//         return arr;
//     }
//     // update (dt) {}
// }
