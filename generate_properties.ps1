$areas = @(
    @{"name"="Banjara Hills"; "lat"=17.4126; "lng"=78.4483},
    @{"name"="Jubilee Hills"; "lat"=17.4313; "lng"=78.4145},
    @{"name"="HITEC City"; "lat"=17.4435; "lng"=78.3772},
    @{"name"="Gachibowli"; "lat"=17.4401; "lng"=78.3489},
    @{"name"="Madhapur"; "lat"=17.4488; "lng"=78.3912},
    @{"name"="Kondapur"; "lat"=17.4622; "lng"=78.3587},
    @{"name"="Kukatpally"; "lat"=17.4834; "lng"=78.3948},
    @{"name"="Miyapur"; "lat"=17.4968; "lng"=78.3614},
    @{"name"="Manikonda"; "lat"=17.3995; "lng"=78.3888},
    @{"name"="Narsingi"; "lat"=17.3900; "lng"=78.3563},
    @{"name"="Tellapur"; "lat"=17.4475; "lng"=78.3031},
    @{"name"="KPHB"; "lat"=17.4939; "lng"=78.3976},
    @{"name"="Begumpet"; "lat"=17.4436; "lng"=78.4617},
    @{"name"="Somajiguda"; "lat"=17.4265; "lng"=78.4593},
    @{"name"="Ameerpet"; "lat"=17.4375; "lng"=78.4482},
    @{"name"="Secunderabad"; "lat"=17.4399; "lng"=78.4983},
    @{"name"="Uppal"; "lat"=17.3984; "lng"=78.5583},
    @{"name"="LB Nagar"; "lat"=17.3457; "lng"=78.5522},
    @{"name"="Dilsukhnagar"; "lat"=17.3685; "lng"=78.5316},
    @{"name"="Shamshabad"; "lat"=17.2625; "lng"=78.3913}
)

$types = @("Apartment", "Villa", "Penthouse", "House")
$amenitiesList = @("Pool", "Gym", "Parking", "Garden", "Security", "Lift", "Clubhouse", "Smart Home", "Play Area", "Power Backup", "Balcony")

$content = "export const INITIAL_PROPERTIES = [`n"

for ($i=1; $i -le 100; $i++) {
    $area = $areas | Get-Random
    $type = $types | Get-Random
    
    if ($type -eq "Apartment") { $bedOptions = @(2,3,4); $bedrooms = $bedOptions | Get-Random }
    elseif ($type -eq "Villa") { $bedOptions = @(3,4,5); $bedrooms = $bedOptions | Get-Random }
    elseif ($type -eq "Penthouse") { $bedOptions = @(4,5); $bedrooms = $bedOptions | Get-Random }
    else { $bedOptions = @(2,3,4); $bedrooms = $bedOptions | Get-Random }
    
    $bathrooms = [math]::Max(2, $bedrooms - 1 + (Get-Random -Minimum 0 -Maximum 2))
    $size = $bedrooms * 600 + (Get-Random -Minimum 0 -Maximum 500)
    $price = $size * 6000 + (Get-Random -Minimum 0 -Maximum 2000000)

    $numAmenities = (Get-Random -Minimum 3 -Maximum 8)
    $propAmenities = @()
    while ($propAmenities.Count -lt $numAmenities) {
        $am = $amenitiesList | Get-Random
        if ($propAmenities -notcontains $am) {
            $propAmenities += $am
        }
    }
    
    $image = "🏢"
    if ($type -eq "Villa") { $image = "🏛️" }
    elseif ($type -eq "Penthouse") { $image = "🌆" }
    elseif ($type -eq "House") { $image = "🏡" }
    
    if ($type -eq "Apartment") { $title = "$bedrooms`BHK Premium Flat in $($area.name)" }
    elseif ($type -eq "Villa") { $title = "Luxury $bedrooms`BHK Villa in $($area.name)" }
    elseif ($type -eq "Penthouse") { $title = "Exclusive $bedrooms`BHK Penthouse in $($area.name)" }
    else { $title = "Spacious $bedrooms`BHK Independent House in $($area.name)" }

    $amStr = ($propAmenities | ForEach-Object { "`"$_`"" }) -join ", "
    
    $lat = $area.lat + (Get-Random -Minimum -100 -Maximum 100) / 10000.0
    $lng = $area.lng + (Get-Random -Minimum -100 -Maximum 100) / 10000.0
    
    $phone = "+91 9" + ((Get-Random -Minimum 100000000 -Maximum 999999999).ToString())
    
    $item = "{ id: $i, title: `"$title`", type: `"$type`", price: $price, area: $size, bedrooms: $bedrooms, bathrooms: $bathrooms, location: `"$($area.name), Hyderabad`", fullAddress: `"Plot No. $((Get-Random -Minimum 1 -Maximum 100)), $($area.name), Hyderabad, Telangana`", lat: $lat, lng: $lng, description: `"A beautiful $($type.ToLower()) located in the prime area of $($area.name), offering great amenities and a comfortable lifestyle.`", amenities: [$amStr], addedBy: `"admin`", image: `"$image`", nearby: [`"Supermarket $((Get-Random -Minimum 1 -Maximum 4))km`", `"Hospital $((Get-Random -Minimum 1 -Maximum 6))km`"], ownerEmail: `"seller_hyd@gaarsathi.com`", ownerPhone: `"$phone`" }"
    
    $content += "    " + $item
    if ($i -lt 100) { $content += "," }
    $content += "`n"
}

$content += "];`n"

Set-Content -Path "frontend\src\utils\properties.js" -Value $content -Encoding UTF8
Write-Output "Successfully generated frontend\src\utils\properties.js"
