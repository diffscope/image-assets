#target photoshop
app.bringToFront();

// Get the script directory
var scriptFolder = new File($.fileName).parent;

// Get the parent directory of the script
var parentFolder = scriptFolder.parent;

// Construct PSD path
var bannerPsdFile = new File(parentFolder + "/banner_demo.psd");

// Check if file exists
if (!bannerPsdFile.exists) {
    alert("banner_demo.psd not found");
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

// Open the banner PSD
var doc = app.open(bannerPsdFile);

// Function to find layer set (group) by name
function findLayerSetByName(doc, name) {
    for (var i = 0; i < doc.layerSets.length; i++) {
        if (doc.layerSets[i].name === name) {
            return doc.layerSets[i];
        }
    }
    return null;
}

// ======================
// Export BannerLight.png
// ======================
var lightGroup = findLayerSetByName(doc, "Light");
var darkGroup = findLayerSetByName(doc, "Dark");

if (lightGroup == null) {
    alert("Light group not found");
    doc.close(SaveOptions.DONOTSAVECHANGES);
    exit();
}
if (darkGroup == null) {
    alert("Dark group not found");
    doc.close(SaveOptions.DONOTSAVECHANGES);
    exit();
}

// Show Light, hide Dark
lightGroup.visible = true;
darkGroup.visible = false;

var outLight = new File(outputFolder.fsName + "/BannerLight.png");
doc.saveAs(outLight, pngOptions, true, Extension.LOWERCASE);

// ======================
// Export BannerDark.png
// ======================
// Show Dark, hide Light
lightGroup.visible = false;
darkGroup.visible = true;

var outDark = new File(outputFolder.fsName + "/BannerDark.png");
doc.saveAs(outDark, pngOptions, true, Extension.LOWERCASE);

// Close document without saving
doc.close(SaveOptions.DONOTSAVECHANGES);

alert("All exports completed!");