// __rmAmd = (function (__loader, __globals) {

//     var define = __loader.define;

//     define("jquery", function () { return { default: jQuery }; });

//     define("validator.js", function (require, exports, module) {

        //Validate all the user inputs
        function validateInputs(evt, minMax, formatAlways) {
            var $this = evt.target;
            var $thisValue = formatInput("", $this.value);
            var _ref = false;
            if ($this.dataset.format != undefined && $thisValue != null) {
                if (minMax) {
                    if ($thisValue > formatInput("", $this.dataset.max)) {
                       
                        $this.value = $this.dataset.max;
                        _ref = true;
                    } else if ($thisValue < formatInput("", $this.dataset.min)) {
                       
                        $this.value = $this.dataset.min;
                        _ref = true;
                    } else {
                        $this.classList.remove("error-outline");
                    }
                }
            } else if ($thisValue == null) {
                
                $this.value = $this.dataset.min;
                _ref = true;
            }
            if ($this.dataset.format === "months") {
                var month = formatInput("number", $this.value);
                $this.value = parseFloat(month).toFixed(0);
            } else {
                if (_ref) {
                    $this.value = formatInput($this.dataset.format, $this.value);
                }
            }
            if (formatAlways) {
                $this.value = formatInput($this.dataset.format, $this.value);
            }
            return _ref;
        }

//         window.validateInputs = validateInputs;
//     });
//     return __loader;
// }(window.__rmAmd, { "jquery": "jQuery"}))