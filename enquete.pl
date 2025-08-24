crime_type(vol). crime_type(assassinat). crime_type(escroquerie).
suspect(john). suspect(mary). suspect(alice). suspect(bruno). suspect(sophie).
has_motive(john, vol). was_near_crime_scene(john, vol). has_fingerprint_on_weapon(john, vol).
has_motive(mary, assassinat). was_near_crime_scene(mary, assassinat). has_fingerprint_on_weapon(mary, assassinat).
has_motive(alice, escroquerie). has_bank_transaction(alice, escroquerie).
has_bank_transaction(bruno, escroquerie). owns_fake_identity(sophie, escroquerie).
is_guilty(S, vol):-has_motive(S,vol),was_near_crime_scene(S,vol),has_fingerprint_on_weapon(S,vol).
is_guilty(S, assassinat):-has_motive(S,assassinat),was_near_crime_scene(S,assassinat),(has_fingerprint_on_weapon(S,assassinat);eyewitness_identification(S,assassinat)).
is_guilty(S, escroquerie):-has_bank_transaction(S,escroquerie).
is_guilty(S, escroquerie):-owns_fake_identity(S,escroquerie).
main:-read(crime(S,C)),(is_guilty(S,C)->writeln(guilty);writeln(not_guilty)),halt.