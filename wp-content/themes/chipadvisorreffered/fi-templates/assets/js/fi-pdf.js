
        var characterMap = [
            { pattern: /\u2011/g, replacement: "-" },
            { pattern: /\’/g, replacement: "'" } 
        ];

        var pdfName = "Reverse Mortgage Estimate";
        var pdf2Name = "detail-report";

        //Reverse Mortgage Estimate.pdf
        function generatePDFEstimation(){
            $("#spin-loader").show();
            $("#pdf-report1").show();

            // Binding the value of PDF section all places 
            var prod = '';
            if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
            if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
            if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
            if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
            if( $("#selected-prod").val() == 0)  prod = '';


            // selected-product-intrest
            // selected-product-year

            //$(".option-table-content tr td.active.selected-chip-rate label span").text(); 7.79%
            //$(".option-table-content tr td.active.selected-chip-rate").parent().find('th').text() 

            var Term            = $(".option-table-content tr td.active.selected-chip-rate label span").text();
            var InterestRate    = $(".option-table-content tr td.active.selected-chip-rate").parent().find('th').text() ;
            var age1            = $("#age1").val();
            var gender1         = $("#gender1").val();
            var age2            = $("#age2").val();
            var gender2         = $("#gender2").val();
            var postalCode      = $("#postal-code").val();
            
            if( !isNullOrEmpty( $("#place-city").val() ) ){
                var city        = $("#place-city").val();
            }else if( !isNullOrEmpty( $("#city-dropdown").val() ) ) {
                var city        = $("#city-dropdown").val();
            }

            var homeType        = $("#home-type").val();

            //Estimated Home Value
            var HV             =  $("#property-value-for-quote").val();
            var EHV             = $('pdf-columns [data-pdf-value="mort"]').text();

            // console.info('popopopooppp', $('[data-pdf-value="mort"]').text());
            $("#Estimated-Reverse-Mortgage-Amount-pdf").empty().html(" <p><strong> " + EHV + "</p></strong>");
            $("#Product-pdf").html(" <p><strong> "+ prod + " </p></strong>" );
            $("#Term-pdf").html(Term);
            $("#InterestRate-pdf").html(InterestRate);
            $("#age1-pdf").html(" <p><strong> "+age1 + " </p></strong>");
            $("#gender1-pdf").html(gender1);
            
            if(gender1 == 'f')
                $("#gender1-pdf").html('<p><strong> Female </p></strong>');
            if(gender1 == 'm')
                $("#gender1-pdf").html('<p><strong> Male </p></strong>');
            

            $("#PostalCode-pdf").html(postalCode);
            $("#city-pdf").html(city);
            $("#PropertyType-pdf").html( homeType );
            $("#HomeValue-pdf").html(HV);
            $("#hv-prod").html(EHV + " " + prod);

            if(age2 != ''){
                $(".homeowner1-optinal").show();

                if(gender2 == 'f')
                    $("#gender2-pdf").html('<p><strong> Female </p></strong>');
                if(gender2 == 'm')
                    $("#gender2-pdf").html('<p><strong> Male </p></strong>');
                
                $("#age2-pdf").html("<p><strong>" + age2 + "</p></strong>");
            }

            //Generating PDF 
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            const source = document.getElementById('pdf-report1');

            pdf.html(source, {
                callback: function (pdf) {
                    pdf.save('Reverse Mortgage Estimate.pdf');
                    $("#spin-loader").hide();
                    // $("#pdf-report1").hide();
                },
                x: 0,              // Set to 0 to remove left margin
                y: 0,              // Set to 0 to remove top margin
                width: 210,        // Full width for A4 page (210mm)
                windowWidth: source.scrollWidth,  // Use the scrollWidth of the source element
                margin: [0, 0, 0, 0] // Remove all four margins (top, right, bottom, left)
            });
        }

        function isNullOrEmpty(value) {
            if (value == null || value == undefined || value == "") {
                return true;
            } else {
                return false;
            }
        }
            
        function isIpadScreen() {
            var screenWidth = window.screen.width;
            var screenHeight = window.screen.height;
            
            // List of common iPad screen dimensions
            var ipadScreens = [
                { width: 768, height: 1024 },  // iPad (Standard)
                { width: 810, height: 1080 }, // iPad Air
                { width: 834, height: 1112 }, // iPad Pro 10.5"
                { width: 834, height: 1194 }, // iPad Pro 11"
                { width: 1024, height: 1366 }, // iPad Pro 12.9"
                { width: 2388 , height: 1668 }, // iPad Pro 11"
            ];
            
            // Check if the current screen matches any known iPad dimensions
            return ipadScreens.some(screen => 
                (screen.width === screenWidth && screen.height === screenHeight) ||
                (screen.width === screenHeight && screen.height === screenWidth) // Account for landscape mode
            );
        }

        function difIpad(){

            //Ipad different
            var screenWidth = window.screen.width;
            var screenHeight = window.screen.height;
            
            // alert(window.screen.width);//834
            // alert(window.screen.height);//1210

            // List of common iPad screen dimensions
            var ipadScreenDiff = [
                { width: 834 , height: 1210 }, // iPad Pro 11"
                { width: 1032 , height: 1376 }, // iPad Pro 11"
            ];
            
            // Check if the current screen matches any known iPad dimensions
            return ipadScreenDiff.some(screen => 
                (screen.width === screenWidth && screen.height === screenHeight) ||
                (screen.width === screenHeight && screen.height === screenWidth) // Account for landscape mode
            );

        }

        function isMobileSafari() {

            var userAgent = navigator.userAgent;
            var isSafari = /^((?!chrome|crios|fxios|android|edg|opr).)*safari/i.test(userAgent) && !/CriOS|FxiOS|OPR|Edg/i.test(userAgent);
            var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
            // Check if the device is iPhone
            var isIphone = /iPhone/i.test(userAgent) ;            
        // difIpad();
            if(isIphone){
                if(isSafari){
                    return true;
                }
            }
            else if(isIpadScreen() || difIpad()){
                return true;
            }
            else{
                return false;
            }
        }

        function exportPDF(pdfName, pdf){
            // Function to split the large base64 string into chunks
                function chunkBase64(base64String, chunkSize) {
                    let chunks = [];
                    for (let i = 0; i < base64String.length; i += chunkSize) {
                        chunks.push(base64String.slice(i, i + chunkSize));
                    }
                    return chunks;
                }

                // Get the base64 string from the PDF
                var base64PDF = pdf.doc.output("datauristring").split(",")[1]; // Get the base64 data part

                // Set chunk size to 1MB (or adjust as needed)
                var chunkSize = 1024 * 1024;
                var chunks = chunkBase64(base64PDF, chunkSize);

                // Function to send a chunk to the server
                function sendChunk(chunkData, chunkIndex) {
                    var formData = new FormData();
                    formData.append("pdfChunk", chunkData);
                    formData.append("chunkIndex", chunkIndex);
                    formData.append("totalChunks", chunks.length);
                    formData.append("action", 'chunks_pdf');
                    formData.append("pdfName", pdfName);
                    jQuery("#spin-loader").show();
                    
                    $.ajax({
                        url: $("#admin_ajax_url").val(), // Replace with your actual server script
                        type: 'POST',
                        data: formData,
                        processData: false,
                        contentType: false,
                        success: function(response) {
                            console.log('Chunk ' + (chunkIndex + 1) + ' uploaded successfully.');

                            if (chunkIndex < chunks.length - 1) {
                                // Send the next chunk
                                sendChunk(chunks[chunkIndex + 1], chunkIndex + 1);
                            } else {
                                console.log("All chunks uploaded successfully.");
                                jQuery("#spin-loader").hide();

                                var pdfUrl = response.data.pdfUrl;
                                var userAgent = navigator.userAgent;
                                var isIphone = /iPhone/i.test(userAgent) ;            
                                var isSafari = /^((?!chrome|crios|fxios|android|edg|opr).)*safari/i.test(userAgent) && !/CriOS|FxiOS|OPR|Edg/i.test(userAgent);


                                if(isIphone){
                                    if(isSafari){
                                        jQuery("#downloadButton").attr('href',pdfUrl);
                                        jQuery("#down-pdf-popup").click();
                                    }else{
                                        window.open(pdfUrl);
                                        setTimeout(function(){
                                            delTmpPDFFiles(response.data.temp_folder);
                                        }, 130000);
                                    }
                                }
                                // else if(confirm("Are you sure you want to open PDF")){
                                    else if(    difIpad() || isIpadScreen()     ){

                                        jQuery("#downloadButton").attr('href',pdfUrl);
                                        jQuery("#down-pdf-popup").click();

                                            // var downloadLink = document.createElement("a");
                                            // downloadLink.href = pdfUrl; 
                                            // downloadLink.target = "_blank"; 
                                            // downloadLink.text = "download-repost"; 
                                            // downloadLink.download = pdfName;
                                            // document.body.appendChild(downloadLink);
                                            // downloadLink.click();
                                            // document.body.removeChild(downloadLink);
                                            setTimeout(function(){
                                                delTmpPDFFiles(response.data.temp_folder);
                                            }, 130000);
                                        }else{
                                            window.open(pdfUrl);
                                            setTimeout(function(){
                                                delTmpPDFFiles(response.data.temp_folder);
                                            }, 130000);
                                        } 
                                // }
                                // else{
                                //     delTmpPDFFiles(response.data.temp_folder);                                  
                                // }
                            }
                        },
                        error: function(xhr, status, error) {
                            jQuery("#spin-loader").hide();
                            console.error("Error uploading chunk", status, error);
                        }
                    });
                }
                // Start sending the first chunk
                sendChunk(chunks[0], 0);
        }
        function delTmpPDFFiles(temp){
            
            $.ajax({
                url: $("#admin_ajax_url").val(), // Replace with your actual server script
                type: 'POST',
                data: {
                    action: "remove_tmp_file_pdf",
                    files: temp
                },
                success: function(response) {
                    console.info(response);
                },
                error: function(xhr, status, error) {
                    console.error("Error removed chunk", status, error);
                }
            });
        }

        function generatePDF() {
            // Generate the PDF
                var pdf = rmlibrary_htmlpdf.default.generate(document.getElementById("client-pdf-content"), {
                    characterMap: characterMap,
                    selectorPrefix: "#client-pdf-content",
                });

                if(!isMobileSafari()){
                    pdf.doc.a11yMetadata(pdfName);
                    pdf.doc.save(pdfName + ".pdf");
                }else{
                    exportPDF(pdfName, pdf );
                }
                
        }       

        function generateSecondPDF(name) {
            var pdf2 = rmlibrary_htmlpdf.default.generate(jQuery(".pdf-container-fullreport #client-pdf-content")[0], {
                characterMap: characterMap,
                selectorPrefix: "#client-pdf-content",
            });

            if(!isMobileSafari()){
                    pdf2.doc.a11yMetadata(name);
                    pdf2.doc.save(name + ".pdf");
                }else{
                    exportPDF(name, pdf2 );
                }
        }

        function generate3rdPDF(name) {
            var pdf2 = rmlibrary_htmlpdf.default.generate(jQuery(".pdf-container-fullreport #client-pdf-content")[0], {
                characterMap: characterMap,
                selectorPrefix: "#client-pdf-content",
            });

            if(!isMobileSafari()){
                    pdf2.doc.a11yMetadata(name);
                    pdf2.doc.save(name + ".pdf");
                }else{
                    exportPDF(name, pdf2 );
                }
        }


        // function generate3rdPDF(name) {
        //     var pdf2 = rmlibrary_htmlpdf.default.generate(jQuery(".pdf-container-fullreport #client-pdf-content2"), {
        //         characterMap: characterMap,
        //         selectorPrefix: "#client-pdf-content2",
        //     });

        //     if(!isMobileSafari()){
        //             pdf2.doc.a11yMetadata(name);
        //             pdf2.doc.save(name + ".pdf");
        //         }else{
        //             exportPDF(name, pdf2 );
        //         }
        // }