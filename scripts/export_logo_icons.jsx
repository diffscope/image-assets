#target photoshop
app.bringToFront();

// Sizes to be generated from the main PSD
var resizeSizes = [32, 48, 64, 96, 128, 256, 512, 1024];

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct PSD paths
var psd16File = new File(parentFolder + "/logo_demo_16.psd");
var psd24File = new File(parentFolder + "/logo_demo_24.psd");
var mainPsdFile = new File(parentFolder + "/logo_demo.psd");

// Check if files exist
if (!psd16File.exists) {
    alert("logo_demo_16.psd not found");
    exit();
}
if (!psd24File.exists) {
    alert("logo_demo_24.psd not found");
    exit();
}
if (!mainPsdFile.exists) {
    alert("logo_demo.psd not found");
    exit();
}

// Select output directory
var outputFolder = Folder.selectDialog("Please select an output folder");
if (outputFolder == null) {
    alert("No output folder selected, operation canceled.");
    exit();
}

// PNG save options
var pngOptions = new PNGSaveOptions();
pngOptions.compression = 9;
pngOptions.interlaced = false;


// ======================
// Export 16x16
// ======================
var doc16 = app.open(psd16File);
var out16 = new File(outputFolder.fsName + "/16x16.png");
doc16.saveAs(out16, pngOptions, true, Extension.LOWERCASE);
doc16.close(SaveOptions.DONOTSAVECHANGES);


// ======================
// Export 24x24
// ======================
var doc24 = app.open(psd24File);
var out24 = new File(outputFolder.fsName + "/24x24.png");
doc24.saveAs(out24, pngOptions, true, Extension.LOWERCASE);
doc24.close(SaveOptions.DONOTSAVECHANGES);


// ======================
// Generate other sizes from main PSD
// ======================
var originalDoc = app.open(mainPsdFile);

for (var i = 0; i < resizeSizes.length; i++) {

    var size = resizeSizes[i];

    // Duplicate document
    var doc = originalDoc.duplicate();

    // Resize (maintain aspect ratio)
    doc.resizeImage(
        UnitValue(size, "px"),
        UnitValue(size, "px"),
        null,
        ResampleMethod.BICUBICAUTOMATIC
    );

    var outFile = new File(outputFolder.fsName + "/" + size + "x" + size + ".png");

    doc.saveAs(outFile, pngOptions, true, Extension.LOWERCASE);

    doc.close(SaveOptions.DONOTSAVECHANGES);
}

// Close main PSD
originalDoc.close(SaveOptions.DONOTSAVECHANGES);

alert("All exports completed!");