/* Shared local team logos. Handles team names, current codes and historical aliases. */
(function(){
 const teams={"ARI": "arizona_cardinals", "ATL": "atlanta_falcons", "BAL": "baltimore_ravens", "BUF": "buffalo_bills", "CAR": "carolina_panthers", "CHI": "chicago_bears", "CIN": "cincinnati_bengals", "CLE": "cleveland_browns", "DAL": "dallas_cowboys", "DEN": "denver_broncos", "DET": "detroit_lions", "GB": "green_bay_packers", "HOU": "houston_texans", "IND": "indianapolis_colts", "JAX": "jacksonville_jaguars", "KC": "kansas_city_chiefs", "LA": "los_angeles_rams", "LAC": "los_angeles_chargers", "LV": "las_vegas_raiders", "MIA": "miami_dolphins", "MIN": "minnesota_vikings", "NE": "new_england_patriots", "NO": "new_orleans_saints", "NYG": "new_york_giants", "NYJ": "new_york_jets", "PHI": "philadelphia_eagles", "PIT": "pittsburgh_steelers", "SEA": "seattle_seahawks", "SF": "san_francisco_49ers", "TB": "tampa_bay_buccaneers", "TEN": "tennessee_titans", "WAS": "washington_commanders"};
 const aliases={WSH:'WAS',OAK:'LV',JAC:'JAX',LAR:'LA',STL:'LA',SD:'LAC',sdp:'LAC',washington_football_team:'WAS',washington_redskins:'WAS',oakland_raiders:'LV',san_diego_chargers:'LAC',st_louis_rams:'LA'};
 const byName=Object.fromEntries(Object.entries(teams).map(([code,slug])=>[slug,code]));
 window.nflLogo=function(name,cls='team-logo'){
    const str=String(name||'').trim(), key=str.toUpperCase();
    const slug=str.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
    const code=aliases[key]||aliases[slug]||byName[slug]||key;
    if(!Object.prototype.hasOwnProperty.call(teams,code))return '';
    const path=(window.ATLAS_LOGOS||{})[code]||'logos/'+teams[code]+'.png';
    const alt=({WAS:'wsh',LA:'lar'})[code]||code.toLowerCase();
    return '<img src="'+path+'" class="'+cls+'" alt="" decoding="async" data-team="'+code+'" data-alt="'+alt+'" onerror="window.nflLogoFallback(this)">';
 };
 window.nflLogoFallback=function(img){
    if(img.dataset.alt){
        const key=img.dataset.alt;delete img.dataset.alt;
        img.src='https://a.espncdn.com/i/teamlogos/nfl/500/'+key+'.png';
    }else{
        const el=document.createElement('span');el.className='abbr';el.textContent=img.dataset.team;img.replaceWith(el);
    }
 };
})();
